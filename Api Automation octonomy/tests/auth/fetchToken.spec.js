const { test, expect } = require('@playwright/test');
const BASE_URL = require('../../config/baseUrl');
const SignInPage = require('../../pages/Signin');
const MicrosoftAuthPage = require('../../pages/MicrosoftAuthPage');
const AuthConfig = require('../../config/auth.config');

const USERNAME = process.env.TEST_USERNAME || 'quickstep-qa-user-02@talentship.io';
const PASSWORD = process.env.TEST_PASSWORD || 'Octonomy@2026';

test('Login using Microsoft and fetch bearer token', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.waitForLoadState('domcontentloaded');

  await page.locator(SignInPage.signInWithMicrosoft).click();
  await page.waitForLoadState('networkidle').catch(() => {});

  await page.locator(MicrosoftAuthPage.emailInput).fill(USERNAME);
  await page.locator(MicrosoftAuthPage.nextButton).first().click();

  await page.locator(MicrosoftAuthPage.passwordInput).fill(PASSWORD);
  await page.locator(MicrosoftAuthPage.nextButton).first().click();

  const yesButton = page.locator(MicrosoftAuthPage.yesButton);
  if (await yesButton.isVisible().catch(() => false)) {
    await yesButton.click();
  }

  await page.waitForURL(url => url.includes('/reports'), { timeout: 30000 });
  expect(page.url()).toContain('/reports');

  const bearerToken = await page.evaluate(() => {
    return (
      localStorage.getItem('access_token') ||
      localStorage.getItem('authToken') ||
      localStorage.getItem('token') ||
      localStorage.getItem('id_token')
    );
  });

  if (!bearerToken) {
    throw new Error('Bearer token not found in localStorage');
  }

  console.log('Bearer Token:', bearerToken);

  AuthConfig.saveBearerToken(bearerToken);

  expect(bearerToken.length).toBeGreaterThan(20);
});
