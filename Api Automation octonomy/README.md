# Playwright API Automation Framework

A comprehensive API automation testing framework built with Playwright and JavaScript. This framework provides a robust foundation for testing REST APIs with reusable utilities, custom assertions, and test data generation.

## Features

- 🚀 **Easy to Use**: Simple API client with intuitive methods for all HTTP verbs
- 🔧 **Reusable Utilities**: Custom assertions, test data generators, and helper functions
- 📊 **Rich Reporting**: HTML reports, JSON output, and detailed test results
- 🎯 **Test Fixtures**: Built-in fixtures for API client initialization
- 🔄 **Retry Logic**: Built-in retry mechanisms for flaky tests
- ⚡ **Performance Testing**: Built-in utilities for measuring response times
- 🎨 **Data Generation**: Faker.js integration for generating test data

## Project Structure

```
.
├── fixtures/              # Test fixtures
│   └── apiFixture.js     # API client fixture
├── tests/                # Test files
│   └── api/              # API test suites
│       ├── users.spec.js
│       ├── posts.spec.js
│       ├── comments.spec.js
│       └── performance.spec.js
├── utils/                # Utility modules
│   ├── apiClient.js      # Base API client
│   ├── assertions.js     # Custom assertions
│   ├── testData.js       # Test data generators
│   └── helpers.js        # Helper functions
├── playwright.config.js  # Playwright configuration
├── package.json          # Dependencies
└── README.md            # This file
```

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install Playwright browsers (if needed):**
   ```bash
   npx playwright install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` file with your API base URL and other configuration.

## Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
BASE_URL=https://jsonplaceholder.typicode.com
API_KEY=your_api_key_here
AUTH_TOKEN=your_auth_token_here
```

### Playwright Configuration

The `playwright.config.js` file contains:
- Test directory configuration
- Reporter settings (HTML, List, JSON)
- Base URL configuration
- Retry and timeout settings

## Usage

### Running Tests

```bash
# Run all tests
npm test

# Run tests in headed mode
npm run test:headed

# Run tests with UI mode
npm run test:ui

# Run tests in debug mode
npm run test:debug

# Run only API tests
npm run test:api

# Run smoke tests
npm run test:smoke

# Run regression tests
npm run test:regression

# View test report
npm run test:report
```

### Writing Tests

#### Basic Test Example

```javascript
const { test } = require('../../fixtures/apiFixture');
const ApiAssertions = require('../../utils/assertions');

test('GET /users - Should retrieve all users', async ({ apiClient }) => {
  const response = await apiClient.get('/users');
  
  ApiAssertions.assertSuccess(response);
  ApiAssertions.assertIsArray(response);
  expect(response.body.length).toBeGreaterThan(0);
});
```

#### Using Test Data Generators

```javascript
const TestData = require('../../utils/testData');

test('POST /users - Should create a new user', async ({ apiClient }) => {
  const newUser = TestData.generateUser();
  const response = await apiClient.post('/users', newUser);
  
  ApiAssertions.assertSuccess(response);
  expect(response.body).toHaveProperty('id');
});
```

#### Authentication

```javascript
test('GET /protected - Should access protected endpoint', async ({ apiClient }) => {
  apiClient.setAuth('your_token_here');
  const response = await apiClient.get('/protected');
  
  ApiAssertions.assertSuccess(response);
});
```

#### Custom Headers

```javascript
test('POST /data - Should send custom headers', async ({ apiClient }) => {
  const response = await apiClient.post('/data', {}, {
    headers: {
      'X-Custom-Header': 'value'
    }
  });
  
  ApiAssertions.assertSuccess(response);
});
```

## API Client Methods

### GET Request
```javascript
const response = await apiClient.get('/endpoint', {
  params: { key: 'value' },
  headers: { 'Custom-Header': 'value' }
});
```

### POST Request
```javascript
const response = await apiClient.post('/endpoint', {
  data: 'value'
}, {
  headers: { 'Content-Type': 'application/json' }
});
```

### PUT Request
```javascript
const response = await apiClient.put('/endpoint', {
  data: 'value'
});
```

### PATCH Request
```javascript
const response = await apiClient.patch('/endpoint', {
  data: 'value'
});
```

### DELETE Request
```javascript
const response = await apiClient.delete('/endpoint');
```

## Custom Assertions

The framework provides various assertion utilities:

```javascript
ApiAssertions.assertStatus(response, 200);
ApiAssertions.assertSuccess(response);
ApiAssertions.assertClientError(response);
ApiAssertions.assertServerError(response);
ApiAssertions.assertBody(response, expectedData);
ApiAssertions.assertHasField(response, 'fieldName');
ApiAssertions.assertIsArray(response);
ApiAssertions.assertArrayLength(response, 10);
ApiAssertions.assertHasHeader(response, 'Content-Type');
ApiAssertions.assertHeaderValue(response, 'Content-Type', 'application/json');
ApiAssertions.assertResponseTime(responseTime, 2000);
ApiAssertions.assertSchema(response, { id: 'number', name: 'string' });
```

## Test Data Generators

Generate test data using Faker.js:

```javascript
TestData.generateUser();
TestData.generatePost(userId);
TestData.generateComment(postId);
TestData.generateAlbum(userId);
TestData.generatePhoto(albumId);
TestData.generateTodo(userId);
TestData.randomString(length);
TestData.randomNumber(min, max);
TestData.randomEmail();
TestData.randomUUID();
```

## Helper Utilities

```javascript
// Wait for specified time
await Helpers.wait(1000);

// Measure execution time
const { result, time } = await Helpers.measureTime(async () => {
  return await apiClient.get('/users');
});

// Retry with exponential backoff
const result = await Helpers.retry(async () => {
  return await apiClient.get('/endpoint');
}, 3, 1000);

// Deep clone object
const cloned = Helpers.deepClone(original);

// Check if empty
const isEmpty = Helpers.isEmpty(value);

// Format date
const dateString = Helpers.formatDate(new Date());

// Extract query params
const params = Helpers.extractQueryParams(url);

// Validate email/URL
const isValidEmail = Helpers.isValidEmail(email);
const isValidUrl = Helpers.isValidUrl(url);
```

## Test Tags

Use tags to organize and run specific test suites:

```javascript
test('@smoke GET /users', async ({ apiClient }) => {
  // Smoke test
});

test('@regression POST /users', async ({ apiClient }) => {
  // Regression test
});
```

Run tagged tests:
```bash
npm run test:smoke      # Run @smoke tests
npm run test:regression # Run @regression tests
```

## Reports

After running tests, view the HTML report:

```bash
npm run test:report
```

Reports are generated in the `playwright-report/` directory.

## Best Practices

1. **Use Descriptive Test Names**: Clearly describe what the test validates
2. **Organize Tests**: Group related tests in describe blocks
3. **Use Test Data Generators**: Avoid hardcoding test data
4. **Add Assertions**: Always verify response status and data
5. **Handle Errors**: Use try-catch for error scenarios
6. **Tag Tests**: Use tags for test categorization (@smoke, @regression, etc.)
7. **Keep Tests Independent**: Each test should be able to run independently
8. **Use Fixtures**: Leverage fixtures for common setup/teardown

## Troubleshooting

### Tests are failing
- Check your `.env` file configuration
- Verify the base URL is correct
- Check network connectivity
- Review test logs for detailed error messages

### Slow test execution
- Reduce the number of parallel workers in `playwright.config.js`
- Optimize test data generation
- Review API response times

### Authentication issues
- Verify API keys/tokens in `.env` file
- Check token expiration
- Ensure correct authentication method is used

## Contributing

1. Follow the existing code structure
2. Add appropriate test cases
3. Update documentation as needed
4. Ensure all tests pass before submitting

## License

ISC

## Support

For issues and questions, please refer to:
- [Playwright Documentation](https://playwright.dev/)
- [Faker.js Documentation](https://fakerjs.dev/)

