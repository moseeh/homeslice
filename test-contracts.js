#!/usr/bin/env node

// Quick Contract Testing Script
// Run with: node test-contracts.js

const { execSync } = require('child_process');

const CONTRACT_ID = 'CCFN47EU27ZPWSZLK35J65SI6YLGA5DK65QRSEWHSLB2OXEN3V762ZCV';
const BASE_CMD = `soroban contract invoke --id ${CONTRACT_ID} --source alice --network testnet`;

console.log('🧪 Testing HomeSlice Smart Contracts...\n');

// Test 1: Get user count
console.log('📊 Test 1: Getting user count...');
try {
  const result = execSync(`${BASE_CMD} -- get_user_count`, { encoding: 'utf8' });
  console.log('✅ Current users:', result.trim().split('\n').pop());
} catch (error) {
  console.log('❌ Error:', error.message);
}

// Test 2: Check if email exists
console.log('\n📧 Test 2: Checking if email exists...');
try {
  const result = execSync(`${BASE_CMD} -- email_exists --email '"test@homeslice.com"'`, { encoding: 'utf8' });
  console.log('✅ Email exists:', result.trim().split('\n').pop());
} catch (error) {
  console.log('❌ Error:', error.message);
}

// Test 3: Register new user (with timestamp to avoid duplicates)
const timestamp = Date.now();
const testEmail = `user${timestamp}@homeslice.com`;
console.log(`\n👤 Test 3: Registering new user (${testEmail})...`);
try {
  const result = execSync(`${BASE_CMD} --send=yes -- register_user --email '"${testEmail}"' --full_name '"Test User ${timestamp}"' --password '"testpass123"' --stellar_address alice`, { encoding: 'utf8' });
  console.log('✅ User registered:', result.trim().split('\n').pop());
} catch (error) {
  console.log('❌ Error:', error.message);
}

// Test 4: Authenticate user
console.log(`\n🔐 Test 4: Authenticating user (${testEmail})...`);
try {
  const result = execSync(`${BASE_CMD} -- authenticate_user --email '"${testEmail}"' --password '"testpass123"'`, { encoding: 'utf8' });
  const userProfile = result.trim().split('\n').pop();
  console.log('✅ Authentication successful!');
  console.log('📋 User Profile:', JSON.stringify(JSON.parse(userProfile), null, 2));
} catch (error) {
  console.log('❌ Error:', error.message);
}

// Test 5: Final user count
console.log('\n📊 Test 5: Final user count...');
try {
  const result = execSync(`${BASE_CMD} -- get_user_count`, { encoding: 'utf8' });
  console.log('✅ Total users now:', result.trim().split('\n').pop());
} catch (error) {
  console.log('❌ Error:', error.message);
}

console.log('\n🎉 Contract testing complete!');
console.log('\n🔗 View on Stellar Explorer:');
console.log(`https://stellar.expert/explorer/testnet/contract/${CONTRACT_ID}`);
