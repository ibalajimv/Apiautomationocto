#!/usr/bin/env node

const AuthConfig = require('../config/auth.config');

const token = AuthConfig.getBearerToken();

if (token && token.length > 0) {
  console.log('✅ Bearer token is configured');
  console.log(`   Token preview: ${token.substring(0, 50)}...`);
  console.log(`   Token length: ${token.length} characters`);
} else {
  console.log('❌ No bearer token configured');
  console.log('\nTo configure a token:');
  console.log('1. Set environment variable: export BEARER_TOKEN="your-token"');
  console.log('2. Run: npm run fetch-token');
  console.log('3. Or save manually: node -e "const AuthConfig = require(\'./config/auth.config\'); AuthConfig.saveBearerToken(\'your-token\');"');
  process.exit(1);
}
