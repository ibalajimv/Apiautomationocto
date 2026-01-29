module.exports = {
  baseURL: process.env.BASE_URL || 'https://talentship.test.octonomy.ai',
  
  endpoints: {
    connectors: {
      base: '/api/appconnect/connectors',
      getById: (id) => `/api/appconnect/connectors/${id}`,
      getUsage: (id) => `/api/appconnect/connectors/${id}/usage`,
      create: '/api/appconnect/connectors',
      update: (id) => `/api/appconnect/connectors/${id}`,
      delete: (id) => `/api/appconnect/connectors/${id}`,
    },
  },

  testData: {
    connectorId: process.env.CONNECTOR_ID || '1337c95a-1cb1-48ad-8eb7-4163014f086b',
  },

  timeouts: {
    default: 30000,
    short: 10000,
    long: 60000,
  },
};
