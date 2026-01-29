const { expect } = require('@playwright/test');
const ApiAssertions = require('../../utils/assertions');

class ConnectorValidator {
  static validateConnectorResponse(response, expectedId) {
    ApiAssertions.assertStatus(response, 200);
    ApiAssertions.assertSuccess(response);

    expect(response.body).toBeDefined();
    expect(typeof response.body).toBe('object');

    ApiAssertions.assertHasField(response, 'id');
    ApiAssertions.assertHasField(response, 'integrationType');
    ApiAssertions.assertHasField(response, 'credentialStoreId');
    ApiAssertions.assertHasField(response, 'connectorType');
    ApiAssertions.assertHasField(response, 'status');
    ApiAssertions.assertHasField(response, 'category');
    ApiAssertions.assertHasField(response, 'credentialPayload');
    ApiAssertions.assertHasField(response, 'webUrl');

    expect(response.body.id).toBe(expectedId);
    expect(typeof response.body.integrationType).toBe('string');
    expect(typeof response.body.credentialStoreId).toBe('string');
    expect(typeof response.body.connectorType).toBe('string');
    expect(typeof response.body.status).toBe('string');
    expect(typeof response.body.category).toBe('string');
    expect(response.body.webUrl === null || typeof response.body.webUrl === 'string').toBe(true);

    ApiAssertions.assertIsArray({ body: response.body.credentialPayload });
    if (response.body.credentialPayload.length > 0) {
      const credential = response.body.credentialPayload[0];
      expect(typeof credential.key).toBe('string');
      expect(typeof credential.type).toBe('string');
      expect(typeof credential.accessToken).toBe('string');
      expect(credential.accessToken.length).toBeGreaterThan(0);
    }
  }

  static validateConnectorUsageResponse(response) {
    ApiAssertions.assertStatus(response, 200);
    ApiAssertions.assertSuccess(response);

    expect(response.body).toBeDefined();
    expect(typeof response.body).toBe('object');

    ApiAssertions.assertHasField(response, 'statusCode');
    ApiAssertions.assertHasField(response, 'data');
    expect(response.body.statusCode).toBe(200);

    const data = response.body.data;
    expect(data).toBeDefined();
    expect(typeof data).toBe('object');

    ApiAssertions.assertHasField({ body: data }, 'agents');
    ApiAssertions.assertHasField({ body: data }, 'tasks');
    ApiAssertions.assertHasField({ body: data }, 'jobs');
    ApiAssertions.assertHasField({ body: data }, 'tools');

    ApiAssertions.assertIsArray({ body: data.agents });
    ApiAssertions.assertIsArray({ body: data.tasks });
    ApiAssertions.assertIsArray({ body: data.jobs });
    ApiAssertions.assertIsArray({ body: data.tools });

    if (data.agents.length > 0) {
      data.agents.forEach(agent => {
        expect(agent).toHaveProperty('id');
        expect(agent).toHaveProperty('name');
        expect(agent).toHaveProperty('description');
        expect(typeof agent.id).toBe('string');
        expect(typeof agent.name).toBe('string');
        expect(typeof agent.description).toBe('string');
      });
    }

    if (data.tasks.length > 0) {
      data.tasks.forEach(task => {
        expect(task).toHaveProperty('id');
        expect(task).toHaveProperty('name');
        expect(task).toHaveProperty('description');
        expect(typeof task.id).toBe('string');
        expect(typeof task.name).toBe('string');
        expect(typeof task.description).toBe('string');
      });
    }

    if (data.tools.length > 0) {
      data.tools.forEach(tool => {
        expect(tool).toHaveProperty('id');
        expect(tool).toHaveProperty('name');
        expect(tool).toHaveProperty('description');
        expect(typeof tool.id).toBe('string');
        expect(typeof tool.name).toBe('string');
        expect(typeof tool.description).toBe('string');
      });
    }
  }

  static validateErrorResponse(response, expectedStatus) {
    ApiAssertions.assertStatus(response, expectedStatus);
    expect(response.body).toBeDefined();
    if (response.body.message) {
      expect(typeof response.body.message).toBe('string');
    }
  }
}

module.exports = ConnectorValidator;
