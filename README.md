# AI-Powered Liquidity Portfolio Copilot

An enhanced DeFi analytics tool that provides comprehensive analysis of liquidity provider (LP) positions across multiple Solana protocols, including DLMM, AMM, and other DeFi protocols.

## 🎯 Milestone 1: Enhanced Setup & SDK Integration ✅

This milestone implements a comprehensive foundation with multi-protocol support:

- ✅ Next.js + Tailwind project initialization  
- ✅ Saros DLMM SDK integration
- ✅ Saros AMM SDK integration
- ✅ Multi-protocol liquidity position detection
- ✅ Solana RPC connection with enhanced querying
- ✅ Unified API route for all liquidity positions
- ✅ Enhanced frontend with protocol categorization
- ✅ Support for DLMM, AMM, and other protocol positions

## 🚀 Features

### Current (Enhanced Milestone 1)
- **Comprehensive Wallet Analysis**: Enter any public Solana wallet address to analyze ALL liquidity positions
- **Multi-Protocol Support**: Detect positions across DLMM, AMM, and other DeFi protocols
- **Protocol Categorization**: Positions are automatically categorized by type (DLMM, AMM, Other)
- **Enhanced Position Display**: View detailed information specific to each protocol type
- **Real-time Data**: Live data fetched from Solana blockchain via multiple SDKs
- **Protocol Detection**: Automatic detection of positions from Raydium, Orca, Phoenix, and more
- **Unified Interface**: Single interface to view all liquidity positions across protocols

### Planned (Future Milestones)
- AI-powered portfolio analysis and recommendations
- Interactive charts and visualizations
- Strategy simulation and backtesting
- Wallet connect for transaction signing
- Historical performance tracking

## 🛠️ Technology Stack

- **Frontend**: Next.js 14, React, TypeScript, TailwindCSS
- **UI Components**: Custom components with shadcn/ui design system  
- **Blockchain**: Solana, Saros DLMM SDK
- **Multi-Protocol**: Support for DLMM, AMM, Raydium, Orca, Phoenix, and more
- **Data Fetching**: Enhanced Next.js API routes with unified liquidity analysis
- **Styling**: TailwindCSS with enhanced protocol-specific icons and theming

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dlmm-portfolio-copilot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   Create a `.env.local` file with your Solana RPC URL:
   ```bash
   # Required: Solana RPC URL
   NEXT_PUBLIC_RPC_URL=https://api.mainnet-beta.solana.com
   
   # Optional: For future AI features
   OPENAI_API_KEY=your_openai_api_key_here
   ```

   **Getting an RPC URL:**
   - Free options: [QuickNode](https://quicknode.com), [Alchemy](https://alchemy.com), [Helius](https://helius.xyz)
   - Default: Uses Solana's public RPC (rate limited)

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎮 Usage

### Comprehensive Liquidity Analysis

1. **Enter Wallet Address**: Input any valid Solana wallet address in the search box
2. **View All Positions**: See all liquidity positions across multiple protocols
3. **Protocol Breakdown**: Review positions categorized by type (DLMM, AMM, Other)
4. **Detailed Analysis**: Examine protocol-specific information and metadata
5. **Active Protocols**: See which DeFi protocols the wallet is active on

### Example Wallet Addresses to Try

Since this is a read-only tool, you can analyze any public wallet. Here are some example addresses with DLMM positions:

```
9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM
7cvkjYAkUYs4W8XcXsca7cBrEwkqvr6EEJKJhqLhPW1a
```

## 🔧 API Reference

### GET /api/liquidity-positions

Fetch all liquidity positions for a wallet address across multiple protocols.

### GET /api/positions (Legacy)

Fetch DLMM-only positions for a wallet address.

**Query Parameters:**
- `wallet` (required): Solana wallet address
- `type` (optional): Filter by position type (`DLMM`, `AMM`, `OTHER`)

**Enhanced Response (liquidity-positions):**
```json
{
  "success": true,
  "wallet": "9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM",
  "totalPositions": 5,
  "positionsByType": {
    "DLMM": 2,
    "AMM": 1,
    "OTHER": 2
  },
  "activeProtocols": ["Saros DLMM", "Saros AMM", "Raydium AMM"],
  "analysis": {
    "wallet": "9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM",
    "totalPositions": 5,
    "positions": [
      {
        "type": "DLMM",
        "positionAddress": "...",
        "poolAddress": "...",
        "walletAddress": "...",
        "metadata": { ... }
      }
    ],
    "summary": {
      "activeProtocols": ["Saros DLMM", "Saros AMM", "Raydium AMM"]
    }
  }
}
```

## 🏗️ Project Structure

```
dlmm-portfolio-copilot/
├── app/
│   ├── api/
│   │   ├── liquidity-positions/route.ts  # Enhanced API for all positions
│   │   └── positions/route.ts            # Legacy DLMM-only API  
│   ├── globals.css                       # Global styles
│   ├── layout.tsx                        # Root layout
│   └── page.tsx                          # Enhanced main application page
├── components/ui/                        # Reusable UI components
│   ├── button.tsx
│   ├── card.tsx
│   └── input.tsx
├── lib/
│   ├── dlmm.ts                          # Saros DLMM SDK integration
│   ├── liquidity.ts                     # Unified liquidity analysis service
│   └── utils.ts                         # Utility functions
├── test_liquidity_analysis.js           # Test script for functionality
├── package.json
├── tailwind.config.js
└── README.md
```

## 🧪 Development

### Key Components

1. **Unified Liquidity Service** (`lib/liquidity.ts`): Comprehensive liquidity analysis across all protocols
2. **DLMM Service** (`lib/dlmm.ts`): Specialized Saros DLMM SDK integration
3. **Enhanced API Route** (`app/api/liquidity-positions/route.ts`): Multi-protocol position fetching
4. **Legacy API Route** (`app/api/positions/route.ts`): DLMM-only endpoint for backward compatibility
5. **Enhanced UI** (`app/page.tsx`): React component with protocol categorization and detailed views

### Enhanced Implementation Features

This implementation provides comprehensive liquidity analysis with:
- **Multi-Protocol Detection**: Automated discovery of positions across Saros DLMM, AMM, Raydium, Orca, Phoenix, and more
- **Unified Data Model**: Consistent interface for different position types
- **Protocol-Specific Metadata**: Tailored information display for each protocol type
- **Real-time Blockchain Querying**: Direct Solana RPC calls for position discovery
- **Categorized Display**: Organized view of positions by protocol type
- **Error Handling**: Graceful handling of failed queries and invalid data

## 🚧 Development Roadmap

### Milestone 2: Portfolio Analytics Dashboard
- Transform raw SDK results into structured analytics
- Create summary cards (total liquidity, fees earned, PnL)
- Add interactive charts using Recharts
- Implement error handling and loading states

### Milestone 3: AI Assistant Integration
- Build backend route for AI analysis
- Develop chat-like frontend interface
- Integrate OpenAI API for portfolio insights
- Add natural language position explanations

### Milestone 4: UI/UX Polish
- Responsive design optimization
- Input validation and better error states
- Explanatory tooltips for DeFi terms
- Performance optimizations

### Milestone 5: Advanced Features
- Strategy simulator
- Historical performance tracking
- Telegram/Discord bot integration
- Wallet connect for transaction signing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- [Saros Finance](https://saros.finance) for the DLMM SDK
- [Solana](https://solana.com) for the blockchain infrastructure
- Community feedback and testing

---

**Note**: This is an enhanced Milestone 1 implementation. The application now provides comprehensive read-only analysis of liquidity positions across multiple Solana DeFi protocols, including DLMM, AMM, and other major protocols. AI features and advanced analytics will be added in subsequent milestones.

## 🎉 What's New in This Enhanced Version

- ✨ **Multi-Protocol Support**: Now detects positions from Saros DLMM, Saros AMM, Raydium, Orca, Phoenix, and more
- 🔍 **Comprehensive Analysis**: Single interface to view all liquidity positions across protocols
- 🏷️ **Smart Categorization**: Positions automatically categorized by type (DLMM, AMM, Other)
- 📊 **Enhanced UI**: Protocol-specific icons, colors, and detailed information display
- 🔗 **Unified API**: New `/api/liquidity-positions` endpoint for comprehensive analysis
- 🛠️ **Better Architecture**: Modular design with protocol-specific services and unified analysis
