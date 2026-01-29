const fs = require('fs');
const path = require('path');

const CONFIG_FILE = path.join(__dirname, '..config/token.json/');

class AuthConfig {
  static getBearerToken(autoFetch = false) {
    if (process.env.BEARER_TOKEN) {
      return process.env.BEARER_TOKEN;
    }

    try {
      if (fs.existsSync(CONFIG_FILE)) {
        const config = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
        if (config.bearerToken) {
          return config.bearerToken;
        }
      }
    } catch (error) {
      console.warn('Warning: Could not read token config file:', error.message);
    }

    if (autoFetch && !process.env.CI) {
      console.log('⚠️  No bearer token found. Run: npm run auto-fetch-token');
    }

    return '';
  }

  static saveBearerToken(token) {
    try {
      const configDir = path.dirname(CONFIG_FILE);
      if (!fs.existsSync(configDir)) {
        fs.mkdirSync(configDir, { recursive: true });
      }

      const config = {
        bearerToken: token,
        updatedAt: new Date().toISOString(),
      };

      fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2), 'utf8');
      console.log('✅ Bearer token saved successfully');
      return true;
    } catch (error) {
      console.error('❌ Error saving bearer token:', error.message);
      return false;
    }
  }

  static clearBearerToken() {
    try {
      if (fs.existsSync(CONFIG_FILE)) {
        fs.unlinkSync(CONFIG_FILE);
        console.log('✅ Bearer token cleared');
        return true;
      }
    } catch (error) {
      console.error('❌ Error clearing bearer token:', error.message);
      return false;
    }
    return false;
  }

  static hasBearerToken() {
    return this.getBearerToken().length > 0;
  }
}

module.exports = AuthConfig;
