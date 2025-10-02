# AI-Powered DLMM Portfolio Copilot — Product Requirements Document (PRD v1.1)

## 1. Executive Summary

The AI-Powered DLMM Portfolio Copilot is a DeFi tool built on top of the Saros DLMM SDKs. It enables users to analyze their liquidity provider (LP) positions and receive AI-powered insights and recommendations. The core design prioritizes accessibility by allowing users to simply enter a public wallet address to view DLMM positions, with wallet-connect reserved for interactive actions (e.g., rebalancing). This makes the demo more hackathon-friendly and usable without requiring personal LP positions.

### Key value propositions:
- **Read-only insights via wallet address input** → quick, no-barrier analytics.
- **AI-powered assistant** → plain-language explanations and actionable suggestions for LPs.
- **Visual portfolio dashboard** → real-time data insights, charts, and performance breakdowns.

### Target users:
- Hackathon judges (demo ease is critical).
- Liquidity providers exploring DLMM strategies.
- Developers wanting to learn from Saros SDK integrations.

## 2. Core Features

### 2.1 Portfolio Analytics Dashboard (Read-Only)
- Input box for public wallet address (primary entry method).
- Fetch and decode DLMM LP positions via `@saros-finance/dlmm-sdk`.
- **Display:**
  - Current bin allocations.
  - Token pair(s) and liquidity per position.
  - Fees earned, PnL (where feasible), impermanent loss estimates.
  - Historical trends (using time series data if retrievable).
- **Visualizations:** line charts, bar charts, pie charts (Recharts/Plotly).

### 2.2 AI-Powered LP Assistant
- Chat-like assistant integrated with analytics data.
- **Functions:**
  - Explain portfolio in plain English.
  - Recommend rebalancing, bin adjustments, or exits.
  - Answer "what-if" questions (e.g., price shifts).
  - Compare strategies (side-by-side outcomes).
- Powered via OpenAI API (or other LLMs).

### 2.3 Optional Enhancements
- **Strategy Simulator & Backtester** → simulate new bin allocations.
- **Telegram/Discord Bot** → query wallet analytics from chat.
- **Wallet Connect (secondary)** → optional for users to take actions.

## 3. Technologies

### Frontend
- **Framework:** Next.js (React + TypeScript).
- **UI:** TailwindCSS + shadcn/ui.
- **Charts:** Recharts or Plotly.

### Backend / Data Layer
- **Blockchain Access:** `@saros-finance/dlmm-sdk` (TS SDK).
- **RPC:** Solana RPC endpoints (mainnet-beta).
- **Data Fetch API:** Next.js API routes (serverless).
- **Caching:** Optional Upstash Redis for rate-limit resilience.

### AI Layer
- **Model:** OpenAI GPT API (gpt-4o-mini for speed/cost).
- **Integration:** Backend sends structured portfolio JSON → AI returns insights.

### Deployment
- **Frontend/Backend:** Vercel (default hackathon deploy).
- **Database (optional):** Supabase/Postgres (if historical data is needed).

## 4. User Flows

### Primary (Address Input)
1. User opens app → sees input box.
2. User enters public wallet address.
3. App fetches DLMM positions → displays portfolio dashboard.
4. AI assistant provides summary + recommendations.

### Secondary (Wallet Connect)
1. User connects wallet via Phantom/Solana wallet adapter.
2. App fetches LP positions for connected wallet.
3. User can approve actions like rebalance or withdraw.

### AI Interaction Flow
1. User clicks on "Ask Copilot."
2. Sends portfolio JSON → AI generates natural-language insights.
3. AI suggestions shown inline or in chat interface.

## 5. Development Milestones

### Milestone 1: Setup & SDK Integration
- Initialize Next.js + Tailwind project.
- Connect to Solana RPC.
- Implement API route to fetch DLMM positions by wallet address.
- Render results in frontend (basic JSON view).

### Milestone 2: Portfolio Analytics Dashboard
- Transform raw SDK results into structured data.
- Create summary cards (liquidity, fees, bin count).
- Add charts (PnL, bin distribution, token allocation).
- Error handling (invalid address, no positions).

### Milestone 3: AI Assistant Integration
- Build backend route to send portfolio data → AI API.
- Develop frontend chat UI.
- Integrate assistant responses into dashboard (e.g., highlights + suggestions).

### Milestone 4: UI/UX Polish
- Intuitive layout, responsive design.
- Add input validation & loading states.
- Add explanatory tooltips for DeFi terms.

### Milestone 5 (Optional Enhancements)
- Add strategy simulator (simulate price movement / bin shift).
- Add Telegram/Discord bot integration.
- Implement wallet connect for transaction signing.

## 6. Acceptance Criteria

- [ ] User can enter a public address and view DLMM positions within 5s.
- [ ] Dashboard displays at least 3 analytics (liquidity, fees, bin distribution).
- [ ] AI assistant can:
  - [ ] Explain positions.
  - [ ] Suggest at least one actionable strategy.
- [ ] Errors handled gracefully (invalid address, no positions).
- [ ] Documentation included in README.

## 7. Submission Checklist

- [ ] Multi-feature demo app (dashboard + AI assistant).
- [ ] Uses `@saros-finance/dlmm-sdk` for position data.
- [ ] Deployed live on Vercel (public URL).
- [ ] Open-source repo on GitHub with README.
- [ ] (Optional) Demo video.
