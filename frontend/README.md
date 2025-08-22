# HomeSlice Frontend

A Next.js application for real estate investment with cryptocurrency payments on the Stellar blockchain.

## Features

- 🏠 **Property Marketplace** - Browse and invest in real estate properties
- 💰 **Crypto Payments** - Support for XLM, USDC, USDT, ETH, and BTC
- 📊 **Portfolio Dashboard** - Track investments, returns, and monthly income
- 🔗 **Stellar Wallet Integration** - Connect Freighter wallet for transactions
- 📱 **Responsive Design** - Works on desktop and mobile devices
- 🔒 **SEC Compliant** - Regulatory compliant investment platform

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS v3
- **UI Components**: Custom components with Lucide React icons
- **TypeScript**: Full type safety
- **State Management**: React hooks

## Prerequisites

- Node.js 18+
- npm or yarn package manager

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd homeslice/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
frontend/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles with Tailwind
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── pages/            # Page components
│   ├── ui/               # Reusable UI components
│   └── navigation.tsx    # Navigation component
├── lib/                  # Utilities and data
│   ├── types.ts          # TypeScript type definitions
│   ├── mock-data.ts      # Mock data for development
│   └── utils.ts          # Utility functions
└── public/               # Static assets
```

## Configuration Files

- `tailwind.config.ts` - Tailwind CSS configuration
- `postcss.config.js` - PostCSS configuration for Tailwind
- `next.config.ts` - Next.js configuration
- `tsconfig.json` - TypeScript configuration

## Deployment

The app can be deployed on any platform that supports Next.js:

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms
```bash
npm run build
npm run start
```

## Environment Variables

No environment variables are required for the basic setup. For production deployment with real Stellar integration, you may need:

- `NEXT_PUBLIC_STELLAR_NETWORK` - Stellar network (testnet/mainnet)
- `NEXT_PUBLIC_HORIZON_URL` - Stellar Horizon server URL

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License.
