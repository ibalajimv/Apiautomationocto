const { expect } = require('@playwright/test');

class ApiAssertions {
  static assertStatus(response, expectedStatus) {
    expect(response.status).toBe(expectedStatus);
  }

  static assertSuccess(response) {
    expect(response.ok).toBe(true);
    expect(response.status).toBeGreaterThanOrEqual(200);
    expect(response.status).toBeLessThan(300);
  }

  static assertClientError(response) {
    expect(response.status).toBeGreaterThanOrEqual(400);
    expect(response.status).toBeLessThan(500);
  }

  static assertServerError(response) {
    expect(response.status).toBeGreaterThanOrEqual(500);
    expect(response.status).toBeLessThan(600);
  }

  static assertBody(response, expectedData) {
    expect(response.body).toMatchObject(expectedData);
  }

  static assertHasField(response, field) {
    expect(response.body).toHaveProperty(field);
  }

  static assertIsArray(response) {
    expect(Array.isArray(response.body)).toBe(true);
  }

  static assertArrayLength(response, expectedLength) {
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBe(expectedLength);
  }

  static assertHasHeader(response, headerName) {
    expect(response.headers).toHaveProperty(headerName.toLowerCase());
  }

  static assertHeaderValue(response, headerName, expectedValue) {
    expect(response.headers[headerName.toLowerCase()]).toBe(expectedValue);
  }

  static assertResponseTime(responseTime, maxTime) {
    expect(responseTime).toBeLessThan(maxTime);
  }

  static assertSchema(response, schema) {
    for (const [key, type] of Object.entries(schema)) {
      expect(response.body).toHaveProperty(key);
      if (type === 'array') {
        expect(Array.isArray(response.body[key])).toBe(true);
      } else if (type === 'object') {
        expect(typeof response.body[key]).toBe('object');
        expect(response.body[key]).not.toBeNull();
      } else {
        expect(typeof response.body[key]).toBe(type);
      }
    }
  }
}

module.exports = ApiAssertions;
