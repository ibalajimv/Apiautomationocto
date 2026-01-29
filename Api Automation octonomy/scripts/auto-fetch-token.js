#!/usr/bin/env node

const AutoTokenFetcher = require('../utils/autoFetchToken');

async function main() {
  try {
    console.log('🚀 Starting automatic token fetch...\n');
    const token = await AutoTokenFetcher.fetchBearerToken();
    console.log('\n✅ Token saved successfully!');
    console.log(`   You can now run your API tests.`);
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Failed to fetch token:', error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { main };

