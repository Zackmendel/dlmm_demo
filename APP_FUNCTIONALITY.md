# AI-Powered DLMM Portfolio Copilot - App Functionality

This document outlines the core functionality and features of the AI-Powered DLMM Portfolio Copilot, a DeFi analytics tool designed to provide comprehensive insights into liquidity provider (LP) positions across various Solana protocols.

## Executive Summary

The AI-Powered DLMM Portfolio Copilot is built on Saros DLMM SDKs and other Solana SDKs. It allows users to analyze their liquidity provider (LP) positions and, in future milestones, receive AI-powered insights and recommendations. The primary goal is accessibility, enabling users to view DLMM positions by simply entering a public wallet address. Wallet connection is reserved for interactive actions, making the demo user-friendly without requiring personal LP positions.

### Key Value Propositions:
- **Read-only insights via wallet address input**: Quick, no-barrier analytics.
- **AI-powered assistant (planned)**: Plain-language explanations and actionable suggestions for LPs.
- **Visual portfolio dashboard (planned)**: Real-time data insights, charts, and performance breakdowns.

## Core Features

### 1. Comprehensive Wallet Analysis
- Users can enter any public Solana wallet address to analyze all liquidity positions.
- **Multi-Protocol Support**: Detects positions across DLMM, AMM, and other DeFi protocols (e.g., Saros DLMM, Saros AMM, Raydium, Orca, Phoenix).
- **Protocol Categorization**: Positions are automatically categorized by type (DLMM, AMM, Other) for organized viewing.
- **Enhanced Position Display**: Detailed information specific to each protocol type is displayed.
- **Real-time Data**: Live data is fetched directly from the Solana blockchain via multiple SDKs.
- **Unified Interface**: A single interface provides a consolidated view of all liquidity positions across various protocols.

### 2. AI-Powered LP Assistant (Future Milestone)
- A chat-like assistant integrated with analytics data will provide:
    - Explanations of portfolio performance in plain English.
    - Recommendations for rebalancing, bin adjustments, or exits.
    - Answers to "what-if" questions regarding price shifts.
    - Comparisons of different strategies.
- This will be powered via the OpenAI API (or other LLMs).

### 3. Portfolio Analytics Dashboard (Future Milestone)
- Will display:
    - Current bin allocations.
    - Token pair(s) and liquidity per position.
    - Fees earned, PnL (where feasible), impermanent loss estimates.
    - Historical trends (using time series data if retrievable).
- Visualizations will include line charts, bar charts, and pie charts (using libraries like Recharts).

## User Flows

### Primary (Address Input)
1. User opens the application and sees an input box.
2. User enters a public Solana wallet address.
3. The app fetches DLMM and other liquidity positions and displays the portfolio dashboard.
4. The AI assistant (in future milestones) will provide a summary and recommendations.

### Secondary (Wallet Connect - Future Milestone)
1. User connects their wallet (e.g., via Phantom/Solana wallet adapter).
2. The app fetches LP positions for the connected wallet.
3. User can approve actions like rebalance or withdraw.

### AI Interaction Flow (Future Milestone)
1. User clicks on "Ask Copilot."
2. The system sends structured portfolio JSON to the AI API.
3. The AI generates natural-language insights and suggestions.
4. AI suggestions are shown inline or in a chat interface.

## Technical Implementation Highlights

- **Frontend**: Next.js 14, React, TypeScript, TailwindCSS with shadcn/ui for components.
- **Backend / Data Layer**: Integration with `@saros-finance/dlmm-sdk` and other Solana SDKs; Solana RPC endpoints (mainnet-beta); Next.js API routes for data fetching.
- **Unified Liquidity Service**: A comprehensive service (`lib/liquidity.ts`) for analyzing liquidity across all supported protocols.
- **Enhanced API Route**: A new `/api/liquidity-positions` endpoint for multi-protocol position fetching.

This application provides a robust foundation for multi-protocol liquidity analysis, with a clear roadmap for integrating AI-powered insights and advanced analytics.
