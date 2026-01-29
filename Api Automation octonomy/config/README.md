# Authentication Configuration

This directory contains authentication configuration and utilities for managing bearer tokens.

## Files

- `auth.config.js` - Authentication configuration utility
- `token.config.example.js` - Example configuration file (copy to `token.config.js`)
- `token.json` - Stored bearer token (auto-generated, git-ignored)

## Getting Started

### Option 1: Fetch Token from Website (Recommended)

Use the interactive script to fetch token from website:

```bash
node scripts/fetch-token.js
```

Follow the prompts to:
1. Enter login URL
2. Enter username/email
3. Enter password
4. Select token location (localStorage, sessionStorage, cookie, response)
5. Enter token key name

The token will be automatically saved to `config/token.json`.

### Option 2: Manual Token Entry

```bash
node scripts/fetch-token.js
# Select option 3 (Manual Token Entry)
# Enter your bearer token
```

### Option 3: Environment Variable

Set the bearer token as an environment variable:

```bash
export BEARER_TOKEN="your-token-here"
```

### Option 4: Direct Token in Code

You can also set the token directly in your test files, though this is less secure.

## Token Priority

The framework checks for tokens in this order:

1. Environment variable (`BEARER_TOKEN`)
2. Config file (`config/token.json`)
3. Empty string (tests will fail with 401)

## Usage in Tests

Tests automatically use the token from `AuthConfig`:

```javascript
const AuthConfig = require('../../config/auth.config');
const bearerToken = AuthConfig.getBearerToken();
```

## Security Notes

- **Never commit** `config/token.json` or `config/token.config.js` to version control
- These files are already in `.gitignore`
- Use environment variables in CI/CD pipelines
- Rotate tokens regularly

## Viewing Current Token

```bash
node scripts/fetch-token.js
# Select option 4 (View Current Token)
```

## Clearing Token

```javascript
const AuthConfig = require('./config/auth.config');
AuthConfig.clearBearerToken();
```

## Custom Token Fetching

For custom authentication flows, use the `TokenFetcher` utility:

```javascript
const TokenFetcher = require('./utils/fetchToken');

const token = await TokenFetcher.fetchTokenFromWebsite({
  loginUrl: 'https://example.com/login',
  username: 'user@example.com',
  password: 'password',
  tokenLocation: 'localStorage',
  tokenKey: 'accessToken',
  customLoginSteps: async (page) => {
    // Custom login steps
    await page.fill('#username', 'user@example.com');
    await page.fill('#password', 'password');
    await page.click('#login-button');
  }
});
```

## Supported Token Locations

- `localStorage` - Token stored in browser localStorage
- `sessionStorage` - Token stored in browser sessionStorage
- `cookie` - Token stored in HTTP cookies
- `header` - Token in Authorization header of API response
- `response` - Token in API response body
- `selector` - Token in DOM element (specify `tokenSelector`)

