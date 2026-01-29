# How to Update Bearer Token

There are **3 ways** to update the bearer token:

## Method 1: Save to Config File (Recommended - Persistent)

### Option A: Using Node.js Command
```bash
node -e "const AuthConfig = require('./config/auth.config'); AuthConfig.saveBearerToken('YOUR_BEARER_TOKEN_HERE');"
```

### Option B: Using Interactive Script
```bash
npm run fetch-token
# Select option 3 (Manual Token Entry)
# Paste your bearer token
```

**Location:** Token is saved to `config/token.json`

**Advantage:** Token persists across terminal sessions

---

## Method 2: Environment Variable (Temporary)

### For Single Test Run
```bash
BEARER_TOKEN="your-token-here" npx playwright test tests/api/Connector.spec.js
```

### For Current Terminal Session
```bash
export BEARER_TOKEN="your-token-here"
npx playwright test tests/api/Connector.spec.js
```

**Location:** Set in your terminal environment

**Advantage:** Good for CI/CD or temporary testing

**Note:** Token only lasts for the current terminal session

---

## Method 3: Fetch from Website (Automated)

```bash
npm run fetch-token
# Select option 1 (Website Login)
# Enter login URL, username, password
# Token will be automatically extracted and saved
```

**Location:** Token is saved to `config/token.json` automatically

**Advantage:** Automated - no manual token copying needed

---

## Check Current Token

```bash
npm run check-token
```

## View Current Token

```bash
npm run fetch-token
# Select option 4 (View Current Token)
```

## Clear Token

```bash
node -e "const AuthConfig = require('./config/auth.config'); AuthConfig.clearBearerToken();"
```

---

## Token Priority Order

The system checks for tokens in this order:

1. **Environment Variable** (`BEARER_TOKEN`) - Highest priority
2. **Config File** (`config/token.json`) - Persistent storage
3. **Empty** - Tests will fail with 401

---

## File Locations

- **Config File:** `config/token.json` (auto-generated, git-ignored)
- **Config Utility:** `config/auth.config.js`
- **Fetch Script:** `scripts/fetch-token.js`

---

## Quick Reference

```bash
# Save token
node -e "const AuthConfig = require('./config/auth.config'); AuthConfig.saveBearerToken('TOKEN');"

# Check token
npm run check-token

# Fetch from website
npm run fetch-token

# Run tests with token
npx playwright test tests/api/Connector.spec.js
```

