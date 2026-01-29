# Automatic Bearer Token Fetching

This framework includes automatic bearer token fetching using Microsoft authentication.

## Quick Start

### Option 1: Run the Auto-Fetch Script
```bash
npm run auto-fetch-token
```

This will:
1. Open a browser window
2. Navigate to Talentship login page
3. Sign in with Microsoft using credentials
4. Extract bearer token from localStorage
5. Save it to `config/token.json`

### Option 2: Run the Test
```bash
npm run fetch-token:test
```

Or directly:
```bash
npx playwright test tests/auth/fetchToken.spec.js
```

This runs the same flow as a Playwright test and saves the token automatically.

## Configuration

### Environment Variables

You can override default credentials using environment variables:

```bash
export TEST_USERNAME="your-email@talentship.io"
export TEST_PASSWORD="YourPassword"
npm run auto-fetch-token
```

Or create a `.env` file:
```
TEST_USERNAME=your-email@talentship.io
TEST_PASSWORD=YourPassword
BASE_URL=https://talentship.test.octonomy.ai
```

### Default Credentials

- **Username**: `quickstep-qa-user-02@talentship.io`
- **Password**: `Octonomy@2026`
- **Base URL**: `https://talentship.test.octonomy.ai`

## Files Created

### Page Objects
- `pages/Signin.js` - Sign-in page selectors
- `pages/MicrosoftAuthPage.js` - Microsoft authentication page selectors

### Utilities
- `utils/autoFetchToken.js` - Core token fetching logic
- `scripts/auto-fetch-token.js` - CLI script to fetch token
- `tests/auth/fetchToken.spec.js` - Test file for token fetching

### Config
- `config/baseUrl.js` - Base URL configuration

## How It Works

1. **Opens browser** and navigates to Talentship login page
2. **Clicks "Sign in with Microsoft"** button
3. **Enters email** in Microsoft auth page
4. **Enters password** in Microsoft auth page
5. **Handles "Stay signed in"** prompt if shown
6. **Waits for redirect** to `/reports` page
7. **Extracts token** from localStorage (checks multiple keys):
   - `access_token`
   - `authToken`
   - `token`
   - `id_token`
   - `accessToken`
8. **Saves token** to `config/token.json` using `AuthConfig.saveBearerToken()`

## Usage in Tests

The token is automatically loaded by the framework:

```javascript
const { test } = require('../../fixtures/apiServiceFixture');

test('My API test', async ({ connectorService }) => {
  // Token is automatically loaded from config/token.json
  const response = await connectorService.getConnector(connectorId);
  // ...
});
```

## Troubleshooting

### Token Not Found
If token is not found in localStorage, the script will:
- List all available localStorage keys
- Show an error message
- Exit with error code

### Login Fails
- Check credentials are correct
- Verify network connectivity
- Ensure Microsoft authentication is working
- Check if 2FA is enabled (may need manual intervention)

### Selectors Not Working
If page selectors change, update:
- `pages/Signin.js` - Sign-in button selector
- `pages/MicrosoftAuthPage.js` - Email, password, button selectors

## Manual Token Fetch

If auto-fetch doesn't work, you can manually:
1. Log in to Talentship in your browser
2. Open browser DevTools (F12)
3. Go to Console tab
4. Run: `localStorage.getItem('access_token')` or check other keys
5. Copy the token
6. Save it: `npm run fetch-token` (choose option 3: Manual Entry)

## Integration with Existing Framework

The auto-fetch feature integrates seamlessly:
- Uses same `AuthConfig` class
- Saves to same `config/token.json` file
- Works with existing `getBearerToken()` method
- No changes needed to existing tests

