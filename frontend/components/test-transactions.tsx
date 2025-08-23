'use client';

import React, { useState } from 'react';
import { realSorobanAuthService } from '../lib/real-soroban-auth';
import { stellarWallet } from '../lib/stellar-wallet';

export default function TestTransactions() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string>('');
  const [walletInfo, setWalletInfo] = useState<any>(null);

  const connectWallet = async () => {
    try {
      setIsLoading(true);
      const info = await stellarWallet.connect();
      setWalletInfo(info);
      setResult(`✅ Wallet connected: ${info?.publicKey}`);
    } catch (error) {
      setResult(`❌ Wallet connection failed: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testUserCount = async () => {
    try {
      setIsLoading(true);
      setResult('📊 Getting user count...');
      const count = await realSorobanAuthService.getUserCount();
      setResult(`✅ User count: ${count}`);
    } catch (error) {
      setResult(`❌ Failed to get user count: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testEmailExists = async () => {
    try {
      setIsLoading(true);
      const email = 'test@homeslice.com';
      setResult(`📧 Checking if ${email} exists...`);
      const exists = await realSorobanAuthService.emailExists(email);
      setResult(`✅ Email ${email} exists: ${exists}`);
    } catch (error) {
      setResult(`❌ Failed to check email: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testRegisterUser = async () => {
    if (!walletInfo) {
      setResult('❌ Please connect wallet first');
      return;
    }

    try {
      setIsLoading(true);
      const timestamp = Date.now();
      const email = `test${timestamp}@homeslice.com`;
      
      setResult(`👤 Registering user: ${email}...`);
      
      const result = await realSorobanAuthService.registerUser({
        email,
        fullName: `Test User ${timestamp}`,
        password: 'testpass123',
        stellarAddress: walletInfo.publicKey,
      });

      if (result.success) {
        setResult(`✅ User registered successfully!\nEmail: ${email}\nUser: ${JSON.stringify(result.user, null, 2)}`);
      } else {
        setResult(`❌ Registration failed: ${result.error}`);
      }
    } catch (error) {
      setResult(`❌ Registration error: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testAuthentication = async () => {
    try {
      setIsLoading(true);
      const email = 'test@homeslice.com';
      
      setResult(`🔐 Authenticating user: ${email}...`);
      
      const result = await realSorobanAuthService.authenticateUser({
        email,
        password: 'password123',
      });

      if (result.success) {
        setResult(`✅ Authentication successful!\nUser: ${JSON.stringify(result.user, null, 2)}`);
      } else {
        setResult(`❌ Authentication failed: ${result.error}`);
      }
    } catch (error) {
      setResult(`❌ Authentication error: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testGetProfile = async () => {
    if (!walletInfo) {
      setResult('❌ Please connect wallet first');
      return;
    }

    try {
      setIsLoading(true);
      setResult(`👤 Getting profile for: ${walletInfo.publicKey}...`);
      
      const profile = await realSorobanAuthService.getUserProfile(walletInfo.publicKey);
      
      if (profile) {
        setResult(`✅ Profile found:\n${JSON.stringify(profile, null, 2)}`);
      } else {
        setResult(`❌ No profile found for this address`);
      }
    } catch (error) {
      setResult(`❌ Failed to get profile: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">🧪 Soroban Contract Testing</h2>
      
      {/* Wallet Status */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-semibold mb-2">Wallet Status</h3>
        {walletInfo ? (
          <div className="text-sm">
            <p>✅ Connected: {walletInfo.publicKey}</p>
            <p>🌐 Network: {walletInfo.network}</p>
          </div>
        ) : (
          <p className="text-gray-600">❌ Not connected</p>
        )}
      </div>

      {/* Test Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        <button
          onClick={connectWallet}
          disabled={isLoading}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
        >
          {walletInfo ? '🔄 Reconnect' : '🔗 Connect Wallet'}
        </button>

        <button
          onClick={testUserCount}
          disabled={isLoading}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
        >
          📊 Get User Count
        </button>

        <button
          onClick={testEmailExists}
          disabled={isLoading}
          className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 disabled:opacity-50"
        >
          📧 Check Email
        </button>

        <button
          onClick={testRegisterUser}
          disabled={isLoading || !walletInfo}
          className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 disabled:opacity-50"
        >
          👤 Register User
        </button>

        <button
          onClick={testAuthentication}
          disabled={isLoading}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50"
        >
          🔐 Authenticate
        </button>

        <button
          onClick={testGetProfile}
          disabled={isLoading || !walletInfo}
          className="px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 disabled:opacity-50"
        >
          👤 Get Profile
        </button>
      </div>

      {/* Loading Indicator */}
      {isLoading && (
        <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500 mr-2"></div>
            <span className="text-blue-700">Processing transaction...</span>
          </div>
        </div>
      )}

      {/* Results */}
      <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm whitespace-pre-wrap">
        <h3 className="text-white font-semibold mb-2">Results:</h3>
        {result || 'Click a button to test contract interactions...'}
      </div>

      {/* Contract Info */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg text-sm">
        <h3 className="font-semibold mb-2">Contract Information</h3>
        <p><strong>Contract ID:</strong> CCFN47EU27ZPWSZLK35J65SI6YLGA5DK65QRSEWHSLB2OXEN3V762ZCV</p>
        <p><strong>Network:</strong> Stellar Testnet</p>
        <p><strong>Explorer:</strong> <a 
          href="https://stellar.expert/explorer/testnet/contract/CCFN47EU27ZPWSZLK35J65SI6YLGA5DK65QRSEWHSLB2OXEN3V762ZCV" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline"
        >
          View on Stellar Explorer
        </a></p>
      </div>
    </div>
  );
}
