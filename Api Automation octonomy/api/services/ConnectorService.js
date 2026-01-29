const ApiClient = require('../../utils/apiClient');
const apiConfig = require('../../config/api.config');

class ConnectorService {
  constructor(apiClient) {
    this.apiClient = apiClient;
    this.baseURL = apiConfig.baseURL;
  }

  async getConnector(connectorId) {
    const endpoint = apiConfig.endpoints.connectors.getById(connectorId);
    return await this.apiClient.get(endpoint);
  }

  async getConnectorUsage(connectorId) {
    const endpoint = apiConfig.endpoints.connectors.getUsage(connectorId);
    return await this.apiClient.get(endpoint);
  }

  async createConnector(connectorData) {
    const endpoint = apiConfig.endpoints.connectors.create;
    return await this.apiClient.post(endpoint, connectorData);
  }

  async updateConnector(connectorId, connectorData) {
    const endpoint = apiConfig.endpoints.connectors.update(connectorId);
    return await this.apiClient.put(endpoint, connectorData);
  }

  async deleteConnector(connectorId) {
    const endpoint = apiConfig.endpoints.connectors.delete(connectorId);
    return await this.apiClient.delete(endpoint);
  }

  async connectorExists(connectorId) {
    try {
      const response = await this.getConnector(connectorId);
      return response.status === 200;
    } catch (error) {
      return false;
    }
  }
}

module.exports = ConnectorService;
