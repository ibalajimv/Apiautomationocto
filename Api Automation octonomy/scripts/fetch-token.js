#!/usr/bin/env node

const TokenFetcher = require('../utils/fetchToken');
const AuthConfig = require('../config/auth.config');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function main() {
  console.log('🔐 Bearer Token Fetcher\n');
  console.log('Select authentication method:');
  console.log('1. Website Login (default)');
  console.log('2. AWS Cognito');
  console.log('3. Manual Token Entry');
  console.log('4. View Current Token');

  const choice = await question('\nEnter choice (1-4): ');

  try {
    switch (choice.trim()) {
      case '2':
        await fetchFromCognito();
        break;
      case '3':
        await manualEntry();
        break;
      case '4':
        viewCurrentToken();
        break;
      case '1':
      default:
        await fetchFromWebsite();
        break;
    }
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  } finally {
    rl.close();
  }
}

async function fetchFromWebsite() {
  console.log('\n📝 Website Login Configuration\n');

  const loginUrl = await question('Login URL: ') || 'https://talentship.test.octonomy.ai/login';
  const username = await question('Username/Email: ');
  const password = await question('Password: ');
  
  console.log('\nToken Location Options:');
  console.log('1. localStorage (default)');
  console.log('2. sessionStorage');
  console.log('3. cookie');
  console.log('4. response body');
  
  const locationChoice = await question('Select location (1-4): ');
  const locations = ['localStorage', 'sessionStorage', 'cookie', 'response'];
  const tokenLocation = locations[parseInt(locationChoice) - 1] || 'localStorage';
  
  const tokenKey = await question('Token key name (default: token): ') || 'token';

  console.log('\n🔄 Fetching token...');
  
  const token = await TokenFetcher.fetchTokenFromWebsite({
    loginUrl,
    username,
    password,
    tokenLocation,
    tokenKey,
  });

  console.log('\n✅ Token saved successfully!');
  console.log(`   Token: ${token.substring(0, 50)}...`);
}

async function fetchFromCognito() {
  console.log('\n📝 AWS Cognito Configuration\n');

  const cognitoUrl = await question('Cognito URL: ');
  const username = await question('Username/Email: ');
  const password = await question('Password: ');
  const clientId = await question('Client ID: ');
  const region = await question('Region (default: eu-central-1): ') || 'eu-central-1';

  console.log('\n🔄 Fetching token from Cognito...');
  
  const token = await TokenFetcher.fetchTokenFromCognito({
    cognitoUrl,
    username,
    password,
    clientId,
    region,
  });

  console.log('\n✅ Token saved successfully!');
  console.log(`   Token: ${token.substring(0, 50)}...`);
}

async function manualEntry() {
  console.log('\n📝 Manual Token Entry\n');
  
  const token = await question('Enter bearer token: ');
  
  if (token && token.trim().length > 0) {
    AuthConfig.saveBearerToken(token.trim());
    console.log('\n✅ Token saved successfully!');
  } else {
    console.log('\n❌ Invalid token');
  }
}

function viewCurrentToken() {
  const token = AuthConfig.getBearerToken();
  
  if (token) {
    console.log('\n✅ Current Bearer Token:');
    console.log(`   ${token.substring(0, 50)}...`);
    console.log(`   Full token length: ${token.length} characters`);
  } else {
    console.log('\n⚠️  No token found');
    console.log('   Set BEARER_TOKEN environment variable or run this script to fetch one');
  }
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = { main };
