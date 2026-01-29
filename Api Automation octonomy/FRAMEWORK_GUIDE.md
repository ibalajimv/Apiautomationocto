# Modern API Framework Structure Guide

This framework uses a **Service Layer Pattern** (similar to Page Object Model for APIs) for better organization and maintainability.

## 📁 New Framework Structure

```
.
├── api/                          # API Service Layer (Business Logic)
│   ├── services/                 # API Service Classes
│   │   └── ConnectorService.js   # Connector API operations
│   └── validators/               # Response Validators
│       └── ConnectorValidator.js # Connector response validation
│
├── config/                       # Configuration
│   ├── api.config.js            # API endpoints & configuration
│   └── auth.config.js           # Authentication config
│
├── fixtures/                     # Test Fixtures
│   └── apiServiceFixture.js     # Provides services to tests
│
├── tests/                        # Test Specifications
│   └── api/
│       └── Connector.spec.js    # Clean, focused test specs
│
└── utils/                        # Utilities
    ├── apiClient.js             # HTTP client
    ├── assertions.js            # Assertion helpers
    └── helpers.js               # General helpers
```

## 🎯 Key Benefits

### 1. **Separation of Concerns**
- **Services**: Handle API operations (GET, POST, PUT, DELETE)
- **Validators**: Handle response validation logic
- **Tests**: Focus only on test scenarios
- **Config**: Centralized configuration

### 2. **Reusability**
- Services can be reused across multiple tests
- Validators ensure consistent validation
- Easy to add new APIs following the same pattern

### 3. **Maintainability**
- Changes to API endpoints only require updating `api.config.js`
- Validation logic centralized in validators
- Tests are clean and readable

### 4. **Scalability**
- Easy to add new API services
- Easy to add new validators
- Easy to add new test suites

## 📝 How to Use

### Writing a New Test

```javascript
const { test } = require('../../fixtures/apiServiceFixture');
const ConnectorValidator = require('../../api/validators/ConnectorValidator');

test('My test', async ({ connectorService }) => {
  // Use the service - no need to manage API client
  const response = await connectorService.getConnector('connector-id');
  
  // Use validators - no need to write validation logic
  ConnectorValidator.validateConnectorResponse(response, 'connector-id');
});
```

### Adding a New API Service

1. **Create Service** (`api/services/MyService.js`):
```javascript
const ApiClient = require('../../utils/apiClient');
const apiConfig = require('../../config/api.config');

class MyService {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  async getResource(id) {
    return await this.apiClient.get(`/api/resource/${id}`);
  }
}

module.exports = MyService;
```

2. **Add to Config** (`config/api.config.js`):
```javascript
endpoints: {
  myResource: {
    base: '/api/resource',
    getById: (id) => `/api/resource/${id}`,
  },
}
```

3. **Add to Fixture** (`fixtures/apiServiceFixture.js`):
```javascript
const MyService = require('../api/services/MyService');

const test = base.extend({
  // ... existing fixtures
  myService: async ({ apiClient }, use) => {
    const service = new MyService(apiClient);
    await use(service);
  },
});
```

4. **Use in Tests**:
```javascript
test('My test', async ({ myService }) => {
  const response = await myService.getResource('id');
});
```

### Adding a New Validator

1. **Create Validator** (`api/validators/MyValidator.js`):
```javascript
const { expect } = require('@playwright/test');
const ApiAssertions = require('../../utils/assertions');

class MyValidator {
  static validateResponse(response) {
    ApiAssertions.assertStatus(response, 200);
    ApiAssertions.assertHasField(response, 'id');
    // ... more validation
  }
}

module.exports = MyValidator;
```

2. **Use in Tests**:
```javascript
const MyValidator = require('../../api/validators/MyValidator');

test('My test', async ({ myService }) => {
  const response = await myService.getResource('id');
  MyValidator.validateResponse(response);
});
```

## 🔧 Configuration

### API Endpoints (`config/api.config.js`)

```javascript
module.exports = {
  baseURL: 'https://api.example.com',
  endpoints: {
    connectors: {
      getById: (id) => `/api/connectors/${id}`,
    },
  },
  testData: {
    connectorId: 'default-id',
  },
};
```

### Environment Variables

Override config via environment variables:
```bash
BASE_URL=https://custom-url.com
CONNECTOR_ID=custom-id
```

## 📊 Comparison: Old vs New

### Old Way (Before)
```javascript
test('Get connector', async () => {
  const apiClient = new ApiClient(baseURL);
  if (bearerToken) apiClient.setAuth(bearerToken);
  await apiClient.init();
  
  const response = await apiClient.get(`/api/appconnect/connectors/${id}`);
  
  expect(response.status).toBe(200);
  expect(response.body.id).toBe(id);
  // ... many more assertions
  
  await apiClient.dispose();
});
```

### New Way (After)
```javascript
test('Get connector', async ({ connectorService }) => {
  const response = await connectorService.getConnector(id);
  ConnectorValidator.validateConnectorResponse(response, id);
});
```

**Benefits:**
- ✅ 80% less code
- ✅ No manual API client management
- ✅ Reusable validation logic
- ✅ Easier to maintain
- ✅ Consistent across tests

## 🚀 Best Practices

1. **Use Services**: Always use service classes, never call API client directly in tests
2. **Use Validators**: Always use validators for response validation
3. **Keep Tests Simple**: Tests should only contain test logic, not API/validation logic
4. **Centralize Config**: All endpoints in `api.config.js`
5. **Reuse Code**: Don't duplicate service or validator code

## 📚 Examples

See `tests/api/Connector.spec.js` for complete examples of the new pattern.

## 🎓 Learning Path

1. **Start Simple**: Use existing services and validators
2. **Add Tests**: Write new tests using existing services
3. **Extend Services**: Add new methods to existing services
4. **Create Services**: Create new services for new APIs
5. **Create Validators**: Create validators for new response types

## 🔄 Migration Guide

To migrate existing tests:

1. Move API calls to a service class
2. Move validation logic to a validator
3. Update test to use fixtures
4. Remove manual API client setup/teardown

The new structure makes it much easier for end users to:
- ✅ Add new tests (just use services)
- ✅ Maintain existing tests (changes in one place)
- ✅ Understand the codebase (clear separation)
- ✅ Scale the framework (follow the pattern)

