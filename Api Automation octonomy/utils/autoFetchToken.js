const { chromium } = require('@playwright/test');
const BASE_URL = require('../config/baseUrl');
const SignInPage = require('../pages/Signin');
const MicrosoftAuthPage = require('../pages/MicrosoftAuthPage');
const AuthConfig = require('../config/auth.config');

const USERNAME = process.env.TEST_USERNAME || 'quickstep-qa-user-02@talentship.io';
const PASSWORD = process.env.TEST_PASSWORD || 'Octonomy@2026';

class AutoTokenFetcher {
  static async fetchBearerToken() {
    console.log('🔐 Starting automatic bearer token fetch...');
    console.log(`   URL: ${BASE_URL}`);
    console.log(`   Username: ${USERNAME}`);

    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();

    try {
      await page.goto(BASE_URL);
      await page.waitForLoadState('domcontentloaded');
      console.log('✅ Loaded Talentship page');

      await page.locator(SignInPage.signInWithMicrosoft).click();
      await page.waitForLoadState('networkidle').catch(() => {});
      console.log('✅ Clicked Microsoft sign-in');

      await page.locator(MicrosoftAuthPage.emailInput).fill(USERNAME);
      await page.locator(MicrosoftAuthPage.nextButton).first().click();
      console.log('✅ Entered email');

      await page.waitForTimeout(1000);

      await page.locator(MicrosoftAuthPage.passwordInput).fill(PASSWORD);
      await page.locator(MicrosoftAuthPage.nextButton).first().click();
      console.log('✅ Entered password');

      await page.waitForTimeout(2000);

      const yesButton = page.locator(MicrosoftAuthPage.yesButton);
      if (await yesButton.isVisible().catch(() => false)) {
        await yesButton.click();
        console.log('✅ Clicked "Yes" to stay signed in');
      }

      await page.waitForURL(url => url.includes('/reports'), { timeout: 30000 });
      console.log('✅ Successfully logged in and redirected');

      const bearerToken = await page.evaluate(() => {
        return (
          localStorage.getItem('access_token') ||
          localStorage.getItem('authToken') ||
          localStorage.getItem('token') ||
          localStorage.getItem('id_token') ||
          localStorage.getItem('accessToken')
        );
      });

      if (!bearerToken) {
        const allKeys = await page.evaluate(() => {
          const keys = [];
          for (let i = 0; i < localStorage.length; i++) {
            keys.push(localStorage.key(i));
          }
          return keys;
        });
        console.error('❌ Bearer token not found in localStorage');
        console.error('   Available keys:', allKeys);
        throw new Error('Bearer token not found in localStorage');
      }

      console.log(`✅ Bearer token fetched successfully (length: ${bearerToken.length})`);
      console.log(`   Token preview: ${bearerToken.substring(0, 50)}...`);

      AuthConfig.saveBearerToken(bearerToken);

      return bearerToken;
    } catch (error) {
      console.error('❌ Error fetching bearer token:', error.message);
      throw error;
    } finally {
      await browser.close();
    }
  }
}

module.exports = AutoTokenFetcher;

