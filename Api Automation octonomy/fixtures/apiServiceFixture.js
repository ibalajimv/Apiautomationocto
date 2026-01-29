const playwright = require('@playwright/test');
const base = playwright.test;
const ApiClient = require('../utils/apiClient');
const AuthConfig = require('../config/auth.config');
const apiConfig = require('../config/api.config');

const ConnectorService = require('../api/services/ConnectorService');

const test = base.extend({
  apiClient: async ({}, use) => {
    const client = new ApiClient(apiConfig.baseURL);
    const bearerToken = AuthConfig.getBearerToken();
    
    if (bearerToken) {
      client.setAuth(bearerToken, 'Bearer');
    }
    
    await client.init();
    await use(client);
    await client.dispose();
  },

  connectorService: async ({ apiClient }, use) => {
    const service = new ConnectorService(apiClient);
    await use(service);
  },
});

module.exports = { test };
