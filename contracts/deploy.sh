#!/bin/bash

# Stellar Contract Deployment Script
# Make sure you have soroban CLI installed: https://soroban.stellar.org/docs/getting-started/setup

set -e

echo "🚀 Deploying HomeSlice contracts to Stellar..."

# Check if soroban CLI is installed
if ! command -v soroban &> /dev/null; then
    echo "❌ Soroban CLI not found. Please install it first:"
    echo "curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh"
    echo "cargo install --locked soroban-cli"
    exit 1
fi

# Navigate to contracts directory
cd "$(dirname "$0")/homeslice-contract"

# Build the contracts
echo "📦 Building contracts..."
cargo build --target wasm32-unknown-unknown --release

# Deploy user-auth contract
echo "🔐 Deploying user-auth contract..."
USER_AUTH_WASM="target/wasm32-unknown-unknown/release/user_auth.wasm"

if [ -f "$USER_AUTH_WASM" ]; then
    # Deploy to testnet
    CONTRACT_ID=$(soroban contract deploy \
        --wasm $USER_AUTH_WASM \
        --source alice \
        --network testnet)
    
    echo "✅ User Auth Contract deployed!"
    echo "Contract ID: $CONTRACT_ID"
    echo "Network: Testnet"
    
    # Save contract ID for frontend
    echo "export const USER_AUTH_CONTRACT_ID = '$CONTRACT_ID';" > ../../frontend/lib/contract-ids.ts
    
else
    echo "❌ Contract WASM file not found. Make sure the build succeeded."
    exit 1
fi

echo "🎉 Deployment complete!"
echo "Update your frontend to use contract ID: $CONTRACT_ID"