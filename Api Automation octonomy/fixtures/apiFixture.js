const playwright = require('@playwright/test');
const base = playwright.test;
const ApiClient = require('../utils/apiClient');

const test = base.extend({
  apiClient: async ({ baseURL }, use) => {
    const client = new ApiClient(baseURL);
    await client.init();
    await use(client);
    await client.dispose();
  },
});

module.exports = { test };
