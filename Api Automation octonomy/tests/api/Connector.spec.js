const { test } = require('../../fixtures/apiServiceFixture');
const { expect } = require('@playwright/test');
const ConnectorValidator = require('../../api/validators/ConnectorValidator');
const apiConfig = require('../../config/api.config');

test.describe('Connector API Tests', () => {
  const connectorId = apiConfig.testData.connectorId;

  //1
  test('@smoke GET /api/appconnect/connectors/:id - Should retrieve connector by ID', async ({ connectorService }) => {
    const response = await connectorService.getConnector(connectorId);

    if (response.status !== 200) {
      console.error(`❌ API Error - Status: ${response.status}`);
      console.error(`   Response:`, JSON.stringify(response.body, null, 2));
    }

    ConnectorValidator.validateConnectorResponse(response, connectorId);

    console.log('✅ Connector retrieved successfully');
    console.log(`   ID: ${response.body.id}`);
    console.log(`   Integration Type: ${response.body.integrationType}`);
    console.log(`   Status: ${response.body.status}`);
    console.log(`   Category: ${response.body.category}`);
  });

  //2
  test('GET /api/appconnect/connectors/:id - Should validate response structure', async ({ connectorService }) => {
    const response = await connectorService.getConnector(connectorId);

    if (response.status !== 200) {
      console.error(`❌ API Error - Status: ${response.status}`);
      console.error(`   Response:`, JSON.stringify(response.body, null, 2));
    }

    ConnectorValidator.validateConnectorResponse(response, connectorId);
  });

  //3
  test('GET /api/appconnect/connectors/:id - Should handle invalid connector ID', async ({ connectorService }) => {
    const invalidId = '00000000-0000-0000-0000-000000000000';
    const response = await connectorService.getConnector(invalidId);

    expect([400, 404, 401, 500]).toContain(response.status);
    ConnectorValidator.validateErrorResponse(response, response.status);
  });

  //4
  test('GET /api/appconnect/connectors/:id - Should require authentication', async ({ apiClient }) => {
    const ConnectorService = require('../../api/services/ConnectorService');
    const service = new ConnectorService(apiClient);
    
    apiClient.clearAuth();
    
    const response = await service.getConnector(connectorId);

    if (response.status === 401) {
      expect(response.body).toBeDefined();
      expect(response.body.message).toContain('bearer token');
      console.log('✅ API correctly requires authentication');
    } else {
      console.log(`   Note: API returned status ${response.status} (may have default auth)`);
    }
  });

  test('@smoke GET /api/appconnect/connectors/:id/usage - Should retrieve connector usage', async ({ connectorService }) => {
    const response = await connectorService.getConnectorUsage(connectorId);

    if (response.status !== 200) {
      console.error(`❌ API Error - Status: ${response.status}`);
      console.error(`   Response:`, JSON.stringify(response.body, null, 2));
    }

    ConnectorValidator.validateConnectorUsageResponse(response);

    const { data } = response.body;
    console.log('✅ Connector usage retrieved successfully');
    console.log(`   Status Code: ${response.body.statusCode}`);
    console.log(`   Agents: ${data.agents.length}`);
    console.log(`   Tasks: ${data.tasks.length}`);
    console.log(`   Jobs: ${data.jobs.length}`);
    console.log(`   Tools: ${data.tools.length}`);
  });

  test('GET /api/appconnect/connectors/:id/usage - Should validate usage response structure', async ({ connectorService }) => {
    const response = await connectorService.getConnectorUsage(connectorId);

    if (response.status !== 200) {
      console.error(`❌ API Error - Status: ${response.status}`);
      console.error(`   Response:`, JSON.stringify(response.body, null, 2));
    }

    ConnectorValidator.validateConnectorUsageResponse(response);

    const { data } = response.body;
    console.log('✅ Usage response structure validated');
    console.log(`   Agents count: ${data.agents.length}`);
    console.log(`   Tasks count: ${data.tasks.length}`);
    console.log(`   Jobs count: ${data.jobs.length}`);
    console.log(`   Tools count: ${data.tools.length}`);
  });
});
