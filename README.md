# 🏠 HomeSlice - Real Estate Investment Platform

A decentralized real estate investment platform built on the Stellar blockchain, enabling fractional property ownership through cryptocurrency payments.

## 🌟 Features

- **Fractional Real Estate Investment** - Invest in premium properties with any amount
- **Stellar Blockchain Integration** - Secure, fast, and low-cost transactions
- **Soroban Smart Contracts** - Automated property management and profit distribution
- **User Authentication** - Secure wallet-based authentication system
- **Modern Web Interface** - Responsive React/Next.js frontend
- **Multi-Currency Support** - Accept various cryptocurrencies via Stellar network

## 🏗️ Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Smart          │    │   Stellar       │
│   (Next.js)     │◄──►│   Contracts      │◄──►│   Network       │
│                 │    │   (Soroban)      │    │                 │
└─────────────────┘    └──────────────────┘    └─────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Rust and Cargo (for smart contracts)
- Freighter Wallet browser extension

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/moseeh/homeslice.git
   cd homeslice
   ```

2. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Install smart contract dependencies**
   ```bash
   cd ../contracts/homeslice-contract
   cargo build
   ```

4. **Start development server**
   ```bash
   cd ../../frontend
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔧 Development

### Frontend Development

```bash
cd frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run test         # Run tests
npm run lint         # Run ESLint
```

### Smart Contract Development

```bash
cd contracts/homeslice-contract
cargo test           # Run all tests
cargo build          # Build contracts
```

## 🧪 Testing

### Smart Contracts
```bash
cd contracts/homeslice-contract
cargo test --verbose
```

### Frontend
```bash
cd frontend
npm test
npm run test:coverage
```

## 📁 Project Structure

```
homeslice/
├── frontend/                 # Next.js frontend application
│   ├── app/                 # App router pages
│   ├── components/          # React components
│   ├── lib/                 # Utility libraries
│   └── __tests__/           # Test files
├── contracts/               # Soroban smart contracts
│   └── homeslice-contract/
│       ├── contracts/       # Contract source code
│       └── target/          # Build artifacts
└── docs/                    # Documentation
```

## 🔐 Authentication System

HomeSlice uses a wallet-based authentication system:

1. **Connect Freighter Wallet** - Users connect their Stellar wallet
2. **Smart Contract Registration** - User data stored on-chain
3. **Secure Authentication** - Cryptographic signature verification
4. **Session Management** - Persistent login state

### Setting Up Freighter Wallet

1. Install [Freighter](https://freighter.app/) browser extension
2. Create or import a Stellar wallet
3. Switch to Testnet for development
4. Get test XLM from [Stellar Laboratory](https://laboratory.stellar.org/#account-creator)

## 🌐 Deployment

### Frontend (Vercel)
```bash
npm run build
# Deploy to Vercel or your preferred platform
```

### Smart Contracts (Stellar Testnet/Mainnet)
```bash
# Deploy to Stellar network
soroban contract deploy --wasm target/wasm32-unknown-unknown/release/user_auth.wasm
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Links

- [Stellar Network](https://stellar.org/)
- [Soroban Documentation](https://soroban.stellar.org/)
- [Freighter Wallet](https://freighter.app/)
- [Next.js Documentation](https://nextjs.org/docs)

## 🔧 Technology Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **React Testing Library** - Component testing
- **Jest** - JavaScript testing framework

### Blockchain
- **Stellar Network** - Fast, low-cost blockchain
- **Soroban** - Smart contract platform
- **Rust** - Smart contract programming language
- **Freighter** - Stellar wallet browser extension

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Git** - Version control
- **GitHub Actions** - CI/CD (planned)

## 🚨 Current Status

- ✅ **Smart Contracts** - User authentication system complete
- ✅ **Frontend Core** - Authentication UI and wallet integration
- ✅ **Testing** - Comprehensive test suite for contracts
- 🚧 **Property Investment** - In development
- 🚧 **Payment Processing** - Planned
- 🚧 **Admin Dashboard** - Planned

## 🐛 Known Issues

- Frontend requires Freighter wallet extension for testing
- Some frontend tests may need wallet mocking for CI/CD
- Smart contract deployment scripts need refinement

## 📈 Roadmap

### Phase 1 (Current)
- [x] User authentication system
- [x] Wallet integration
- [x] Basic UI components

### Phase 2 (Next)
- [ ] Property listing smart contracts
- [ ] Investment transaction handling
- [ ] Property management dashboard

### Phase 3 (Future)
- [ ] Multi-property portfolios
- [ ] Automated profit distribution
- [ ] Mobile application

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Join our community discussions
- Check the documentation

## 🙏 Acknowledgments

- Stellar Development Foundation for the amazing blockchain platform
- Soroban team for smart contract capabilities
- Open source community for tools and libraries

---

**Built with ❤️ on the Stellar blockchain**