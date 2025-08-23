#!/bin/bash

# Stellar Development Environment Setup
set -e

echo "🌟 Setting up Stellar development environment..."

# Install Rust if not present
if ! command -v rustc &> /dev/null; then
    echo "📦 Installing Rust..."
    curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y
    source ~/.cargo/env
fi

# Add wasm32 target
echo "🎯 Adding WebAssembly target..."
rustup target add wasm32-unknown-unknown

# Install Soroban CLI
echo "🛠️ Installing Soroban CLI..."
cargo install --locked soroban-cli

# Configure Soroban for testnet
echo "⚙️ Configuring Soroban for testnet..."
soroban network add \
  --global testnet \
  --rpc-url https://soroban-testnet.stellar.org:443 \
  --network-passphrase "Test SDF Network ; September 2015"

# Create test identity
echo "👤 Creating test identity..."
soroban keys generate --global alice --network testnet

# Fund the account
echo "💰 Funding test account..."
soroban keys fund alice --network testnet

echo "✅ Stellar environment setup complete!"
echo "You can now deploy contracts using: ./contracts/deploy.sh"