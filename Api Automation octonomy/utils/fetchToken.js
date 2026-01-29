const { chromium } = require('@playwright/test');
const AuthConfig = require('../config/auth.config');

class TokenFetcher {
  static async fetchTokenFromWebsite(options = {}) {
    const {
      loginUrl,
      username,
      password,
      tokenSelector = null,
      tokenLocation = 'localStorage',
      tokenKey = 'token',
      waitForNavigation = true,
      customLoginSteps = null,
    } = options;

    if (!loginUrl) {
      throw new Error('Login URL is required');
    }

    console.log('🔐 Starting token fetch process...');
    console.log(`   Login URL: ${loginUrl}`);

    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();

    try {
      await page.goto(loginUrl, { waitUntil: 'networkidle' });
      console.log('✅ Loaded login page');

      if (customLoginSteps && typeof customLoginSteps === 'function') {
        await customLoginSteps(page);
      } else if (username && password) {
        await this.performDefaultLogin(page, username, password);
      }

      if (waitForNavigation) {
        await page.waitForLoadState('networkidle');
      }

      let token = null;

      switch (tokenLocation) {
        case 'localStorage':
          token = await page.evaluate((key) => {
            return localStorage.getItem(key) || localStorage.getItem('accessToken') || localStorage.getItem('idToken');
          }, tokenKey);
          break;

        case 'sessionStorage':
          token = await page.evaluate((key) => {
            return sessionStorage.getItem(key) || sessionStorage.getItem('accessToken') || sessionStorage.getItem('idToken');
          }, tokenKey);
          break;

        case 'cookie':
          const cookies = await context.cookies();
          const tokenCookie = cookies.find(c => 
            c.name.toLowerCase().includes('token') || 
            c.name.toLowerCase().includes('auth') ||
            c.name === tokenKey
          );
          token = tokenCookie ? tokenCookie.value : null;
          break;

        case 'header':
          const response = await page.waitForResponse(
            response => response.url().includes('/api/') || response.url().includes('/auth/'),
            { timeout: 10000 }
          ).catch(() => null);
          
          if (response) {
            const authHeader = response.headers()['authorization'] || response.headers()['Authorization'];
            if (authHeader) {
              token = authHeader.replace('Bearer ', '');
            }
          }
          break;

        case 'response':
          const apiResponse = await page.waitForResponse(
            response => response.url().includes('/api/') || response.url().includes('/auth/'),
            { timeout: 10000 }
          ).catch(() => null);
          
          if (apiResponse) {
            const responseBody = await apiResponse.json().catch(() => ({}));
            token = responseBody.token || responseBody.accessToken || responseBody.idToken || responseBody.data?.token;
          }
          break;

        case 'selector':
          if (tokenSelector) {
            const element = await page.$(tokenSelector);
            if (element) {
              token = await element.textContent();
            }
          }
          break;
      }

      if (!token) {
        token = await page.evaluate(() => {
          for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key.toLowerCase().includes('token') || key.toLowerCase().includes('auth')) {
              return localStorage.getItem(key);
            }
          }
          for (let i = 0; i < sessionStorage.length; i++) {
            const key = sessionStorage.key(i);
            if (key.toLowerCase().includes('token') || key.toLowerCase().includes('auth')) {
              return sessionStorage.getItem(key);
            }
          }
          return null;
        });
      }

      if (token) {
        console.log('✅ Token fetched successfully');
        console.log(`   Token preview: ${token.substring(0, 50)}...`);
        
        AuthConfig.saveBearerToken(token);
        
        return token;
      } else {
        throw new Error('Token not found. Please check tokenLocation and tokenKey settings.');
      }
    } catch (error) {
      console.error('❌ Error fetching token:', error.message);
      throw error;
    } finally {
      await browser.close();
    }
  }

  static async performDefaultLogin(page, username, password) {
    const usernameSelectors = [
      'input[type="email"]',
      'input[name="email"]',
      'input[name="username"]',
      'input[name="user"]',
      'input[id*="email"]',
      'input[id*="username"]',
      'input[placeholder*="email" i]',
      'input[placeholder*="username" i]',
    ];

    const passwordSelectors = [
      'input[type="password"]',
      'input[name="password"]',
      'input[id*="password"]',
    ];

    const submitSelectors = [
      'button[type="submit"]',
      'input[type="submit"]',
      'button:has-text("Sign in")',
      'button:has-text("Login")',
      'button:has-text("Log in")',
    ];

    let usernameField = null;
    for (const selector of usernameSelectors) {
      try {
        usernameField = await page.$(selector);
        if (usernameField) {
          await usernameField.fill(username);
          console.log(`✅ Filled username using selector: ${selector}`);
          break;
        }
      } catch (e) {
      }
    }

    if (!usernameField) {
      throw new Error('Could not find username/email input field');
    }

    let passwordField = null;
    for (const selector of passwordSelectors) {
      try {
        passwordField = await page.$(selector);
        if (passwordField) {
          await passwordField.fill(password);
          console.log(`✅ Filled password using selector: ${selector}`);
          break;
        }
      } catch (e) {
      }
    }

    if (!passwordField) {
      throw new Error('Could not find password input field');
    }

    let submitButton = null;
    for (const selector of submitSelectors) {
      try {
        submitButton = await page.$(selector);
        if (submitButton) {
          await submitButton.click();
          console.log(`✅ Clicked submit using selector: ${selector}`);
          break;
        }
      } catch (e) {
      }
    }

    if (!submitButton) {
      await passwordField.press('Enter');
      console.log('✅ Pressed Enter to submit');
    }

    await page.waitForTimeout(2000);
  }

  static async fetchTokenFromCognito(options = {}) {
    const {
      cognitoUrl,
      username,
      password,
      clientId,
      region = 'eu-central-1',
    } = options;

    console.log('🔐 Fetching token from AWS Cognito...');

    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();

    try {
      await page.goto(cognitoUrl, { waitUntil: 'networkidle' });

      await page.fill('input[name="username"]', username);
      await page.fill('input[name="password"]', password);
      await page.click('button[type="submit"]');

      await page.waitForLoadState('networkidle');

      const token = await page.evaluate(() => {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key.includes('CognitoIdentityServiceProvider') || key.includes('idToken')) {
            const value = localStorage.getItem(key);
            if (value && value.startsWith('eyJ')) {
              return value;
            }
          }
        }
        return null;
      });

      if (token) {
        AuthConfig.saveBearerToken(token);
        return token;
      }

      throw new Error('Could not extract token from Cognito');
    } finally {
      await browser.close();
    }
  }
}

module.exports = TokenFetcher;
