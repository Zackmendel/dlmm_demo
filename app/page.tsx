'use client'

import React, { useState } from 'react'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import {
  Tooltip, TooltipContent, TooltipProvider, TooltipTrigger
} from '../components/ui/tooltip'
import {
  FiSearch as Search,
  FiLoader as Loader2,
  FiAlertCircle as AlertCircle,
  FiTrendingUp as TrendingUp,
  FiDollarSign as DollarSign,
  FiBarChart as BarChart3,
  FiLayers as Layers,
  FiZap as Zap,
  FiActivity as Activity,
  FiFilter as Filter,
  FiArrowUp as ArrowUp,
  FiArrowDown as ArrowDown,
  FiList as List,
  FiCreditCard as CreditCard,
  FiRefreshCcw as RefreshCcw,
  FiGrid as Grid,
  FiMaximize as Maximize,
  FiDatabase as Database,
  FiPercent as Percent,
  FiShare2 as Share2
} from 'react-icons/fi'
import { FaWallet as WalletIcon } from 'react-icons/fa'; // Using FaWallet for a more general wallet icon
import { isValidSolanaAddress, formatNumber, cn } from '../lib/utils'
import { LiquidityType, LiquidityPosition, LiquidityAnalysis } from '../lib/liquidity'
import {
  ProtocolDistributionChart,
  FeesOverTimeChart,
  PnLChart,
  VolumeChart,
  BinDistributionChart,
  PositionValueChart
} from '../components/charts/LiquidityCharts'
import { AICopilotChat } from '../components/chat/AICopilotChat'

interface LiquidityPositionsResponse {
  success: boolean
  wallet: string
  totalPositions: number
  positionsByType: {
    [LiquidityType.DLMM]: number
    [LiquidityType.AMM]: number
    [LiquidityType.OTHER]: number
  }
  activeProtocols: string[]
  analysis: LiquidityAnalysis
}

// Colors for different protocols (duplicated from LiquidityCharts for now, consider centralizing)
const PROTOCOL_COLORS = {
  [LiquidityType.DLMM]: '#10b981', // green
  [LiquidityType.AMM]: '#f59e0b',   // orange  
  [LiquidityType.OTHER]: '#8b5cf6'  // purple
}

// Generate mock time series data for demonstration
const generateTimeSeriesData = (days: number = 30) => {
  const data = []
  const now = new Date()
  
  for (let i = days; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)
    
    data.push({
      date: date.toISOString().split('T')[0],
      fees: Math.random() * 100 + 20,
      pnl: Math.random() * 200 - 100,
      volume: Math.random() * 50000 + 10000
    })
  }
  
  return data
}

export default function Home() {
  const [walletAddress, setWalletAddress] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [liquidityData, setLiquidityData] = useState<LiquidityPositionsResponse | null>(null)
  const [aiLoading, setAiLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([]);

  // Filtering and sorting state
  const [selectedProtocol, setSelectedProtocol] = useState<LiquidityType | 'ALL'>('ALL')
  const [sortBy, setSortBy] = useState<'value' | 'fees' | 'type' | 'date'>('value')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')

  const handleSearch = async () => {
    if (!walletAddress.trim()) {
      setError('Please enter a wallet address')
      return
    }

    if (!isValidSolanaAddress(walletAddress)) {
      setError('Please enter a valid Solana wallet address')
      return
    }

    setLoading(true)
    setError('')
    setLiquidityData(null)
    setChatMessages([]); // Clear chat messages on new search

    try {
      const response = await fetch(`/api/liquidity-positions?wallet=${encodeURIComponent(walletAddress)}`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch liquidity positions')
      }

      setLiquidityData(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleSendMessage = async (message: string) => {
    if (!liquidityData) return;

    setChatMessages((prevMessages) => [...prevMessages, { role: 'user', content: message }]);
    setAiLoading(true);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          portfolio: liquidityData.analysis, // Send the entire analysis object
          prompt: message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get AI response');
      }

      setChatMessages((prevMessages) => [...prevMessages, { role: 'assistant', content: data.response }]);
    } catch (err) {
      console.error('Error sending message to AI assistant:', err);
      setChatMessages((prevMessages) => [
        ...prevMessages,
        { role: 'assistant', content: 'Sorry, I could not get a response from the AI assistant.' },
      ]);
    } finally {
      setAiLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  // Filter and sort positions
  const getFilteredAndSortedPositions = () => {
    if (!liquidityData) return [];

    let positions = Object.values(liquidityData.analysis).flat() as LiquidityPosition[];

    if (selectedProtocol !== 'ALL') {
      positions = positions.filter((p) => p.type === selectedProtocol);
    }

    // Basic sorting logic (expand as needed)
    if (sortBy === 'value') {
      positions.sort((a, b) => (sortOrder === 'asc' ? (a.usdValue || 0) - (b.usdValue || 0) : (b.usdValue || 0) - (a.usdValue || 0)));
    } else if (sortBy === 'fees') {
      positions.sort((a, b) => (sortOrder === 'asc' ? (a.cumulativeFeesUsd || 0) - (b.cumulativeFeesUsd || 0) : (b.cumulativeFeesUsd || 0) - (a.cumulativeFeesUsd || 0)));
    } else if (sortBy === 'type') {
      positions.sort((a, b) => (sortOrder === 'asc' ? a.type.localeCompare(b.type) : b.type.localeCompare(a.type)));
    }
    // "date" sorting would require dateOpened field in LiquidityPosition

    return positions;
  };


  const filteredPositions = getFilteredAndSortedPositions()

  // Mock data for charts if no real data is available yet
  const mockTimeSeriesData = generateTimeSeriesData();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 lg:mb-12 px-4">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            AI-Powered Liquidity Portfolio Copilot
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto">
            Comprehensive analysis of all your liquidity provider positions across Solana DeFi protocols.
            Check DLMM, AMM, and other liquidity positions with AI-powered insights.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Left Column: Search Section and Dashboard */}
          <div className="md:col-span-2 flex flex-col space-y-6 lg:space-y-8">
            {/* Search Section */}
            <div className="max-w-2xl w-full mx-auto md:max-w-none">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl">
                    <Search className="h-5 w-5 sm:h-6 sm:w-6" />
                    Wallet Address Lookup
                  </CardTitle>
                  <CardDescription className="text-sm sm:text-base">
                    Enter a Solana wallet address to analyze all liquidity positions across DeFi protocols
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Input
                      type="text"
                      placeholder="Enter Solana wallet address (e.g., 5...aB1)"
                      value={walletAddress}
                      onChange={(e) => setWalletAddress(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="flex-1 text-base sm:text-lg p-2 sm:p-3"
                      disabled={loading}
                    />
                    <Button onClick={handleSearch} disabled={loading} className="text-base sm:text-lg px-4 py-2">
                      {loading ? (
                        <Loader2 className="h-5 w-5 animate-spin" />
                      ) : (
                        <Search className="h-5 w-5" />
                      )}
                      Search
                    </Button>
                  </div>
                  {error && (
                    <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                      <AlertCircle className="h-4 w-4" /> {error}
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Dashboard Content - conditionally rendered */}
            {loading ? (
              <div className="space-y-6 lg:space-y-8">
                {/* Skeleton for Overall Portfolio Summary */}
                <Card>
                  <CardHeader>
                    <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/3 mt-2"></div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {[...Array(5)].map((_, i) => (
                        <Card key={i} className="bg-gray-50">
                          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                            <div className="h-4 w-4 bg-gray-200 rounded-full"></div>
                          </CardHeader>
                          <CardContent>
                            <div className="h-6 bg-gray-300 rounded w-1/2"></div>
                            <div className="h-3 bg-gray-200 rounded w-1/4 mt-1"></div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                    <div className="mt-8 h-64 bg-gray-100 rounded"></div> {/* Chart skeleton */}
                    <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
                      <div className="h-48 bg-gray-100 rounded"></div>
                      <div className="h-48 bg-gray-100 rounded"></div>
                      <div className="h-48 bg-gray-100 rounded"></div>
                    </div>
                    <div className="mt-8 h-64 bg-gray-100 rounded"></div>
                  </CardContent>
                </Card>

                {/* Skeleton for Filtering & Sorting Controls */}
                <Card>
                  <CardHeader>
                    <div className="h-6 bg-gray-200 rounded w-1/3"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/4 mt-2"></div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {[...Array(3)].map((_, i) => (
                        <div key={i} className="space-y-2">
                          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                          <div className="h-10 bg-gray-100 rounded"></div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Skeleton for Individual Position Cards */}
                {[...Array(2)].map((_, i) => (
                  <Card key={i}>
                    <CardHeader>
                      <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2 mt-2"></div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[...Array(4)].map((_, j) => (
                          <div key={j} className="space-y-2">
                            <div className="h-4 bg-gray-200 rounded w-2/5"></div>
                            <div className="h-6 bg-gray-300 rounded w-3/4"></div>
                          </div>
                        ))}
                      </div>
                      <div className="h-40 sm:h-48 bg-gray-100 rounded mt-4"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : liquidityData && (
              <>
                {/* Overall Portfolio Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl">
                      <Layers className="h-5 w-5 sm:h-6 sm:w-6" /> Overall Portfolio Summary
                    </CardTitle>
                    <CardDescription className="text-sm sm:text-base">Aggregated insights across all detected liquidity positions.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <Card className="bg-blue-50">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                          <CardTitle className="text-sm font-medium">
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger>Total Positions</TooltipTrigger>
                                <TooltipContent>The total number of liquidity positions across all detected protocols.</TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </CardTitle>
                          <Layers className="h-4 w-4 text-gray-500" />
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold">{liquidityData.totalPositions}</div>
                          <p className="text-xs text-gray-500">Across all protocols</p>
                        </CardContent>
                      </Card>

                      <Card className="bg-yellow-50">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                          <CardTitle className="text-sm font-medium">
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger>Total Value</TooltipTrigger>
                                <TooltipContent>The aggregated USD value of all liquidity positions.</TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </CardTitle>
                          <DollarSign className="h-4 w-4 text-gray-500" />
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold">${formatNumber(Object.values(liquidityData.analysis).flat().reduce((sum, p) => sum + (p.usdValue || 0), 0))}</div>
                          <p className="text-xs text-gray-500">Aggregated USD value</p>
                        </CardContent>
                      </Card>

                      <Card className="bg-indigo-50">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                          <CardTitle className="text-sm font-medium">
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger>Total Fees</TooltipTrigger>
                                <TooltipContent>The total cumulative fees earned across all liquidity positions.</TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </CardTitle>
                          <TrendingUp className="h-4 w-4 text-gray-500" />
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold">${formatNumber(Object.values(liquidityData.analysis).flat().reduce((sum, p) => sum + (p.cumulativeFeesUsd || 0), 0))}</div>
                          <p className="text-xs text-gray-500">Cumulative fees earned</p>
                        </CardContent>
                      </Card>

                      <Card className="bg-green-50">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                          <CardTitle className="text-sm font-medium">
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger>DLMM Positions</TooltipTrigger>
                                <TooltipContent>Dynamic Liquidity Market Maker positions.</TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </CardTitle>
                          <BarChart3 className="h-4 w-4 text-gray-500" />
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold">
                            {liquidityData.positionsByType[LiquidityType.DLMM] || 0}
                          </div>
                          <p className="text-xs text-gray-500">Dynamic concentrated liquidity</p>
                        </CardContent>
                      </Card>

                      <Card className="bg-purple-50">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                          <CardTitle className="text-sm font-medium">
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger>AMM Positions</TooltipTrigger>
                                <TooltipContent>Automated Market Maker positions.</TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </CardTitle>
                          <Activity className="h-4 w-4 text-gray-500" />
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold">
                            {liquidityData.positionsByType[LiquidityType.AMM] || 0}
                          </div>
                          <p className="text-xs text-gray-500">Automated Market Maker pools</p>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Active Protocols */}
                    <div className="mt-6">
                      <h3 className="text-lg font-semibold mb-2">Active Protocols</h3>
                      <div className="flex flex-wrap gap-2">
                        {liquidityData.activeProtocols.map((protocol, index) => (
                          <TooltipProvider key={index}>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <span
                                  className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700"
                                >
                                  {protocol}
                                </span>
                              </TooltipTrigger>
                              <TooltipContent>{`Positions found in ${protocol}`}</TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        ))}
                      </div>
                    </div>

                    {/* Protocol Distribution Chart */}
                    {liquidityData.totalPositions > 0 && (
                      <div className="mt-8">
                        <h3 className="text-lg font-semibold mb-2">Liquidity Distribution by Protocol</h3>
                        <div className="h-64">
                          <ProtocolDistributionChart
                            data={Object.entries(liquidityData.positionsByType).map(([type, count]) => ({
                              name: type,
                              value: count,
                              color: PROTOCOL_COLORS[type as LiquidityType],
                            }))}
                          />
                        </div>
                      </div>
                    )}

                    {/* New Charts for Fees, PnL, Volume */}
                    <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
                      <FeesOverTimeChart data={mockTimeSeriesData.map(d => ({ date: d.date, fees: d.fees }))} />
                      <PnLChart data={mockTimeSeriesData.map(d => ({ date: d.date, pnl: d.pnl }))} />
                      <VolumeChart data={mockTimeSeriesData.map(d => ({ name: d.date, value: d.volume }))} title="Total Pool Volume" />
                    </div>

                    {/* Position Value Chart */}
                    {liquidityData.totalPositions > 0 && (
                      <div className="mt-8">
                        <h3 className="text-lg font-semibold mb-2">Liquidity Value by Protocol</h3>
                        <div className="h-64">
                          <PositionValueChart
                            data={Object.values(LiquidityType).map(type => {
                              const protocolPositions = filteredPositions.filter(p => p.type === type);
                              const totalValue = protocolPositions.reduce((sum, pos) => sum + (pos.usdValue || 0), 0);
                              return {
                                protocol: type,
                                value: totalValue,
                                positions: protocolPositions.length,
                              };
                            }).filter(item => item.value > 0 || item.positions > 0)}
                          />
                        </div>
                      </div>
                    )}

                  </CardContent>
                </Card>

                {/* Filtering & Sorting Controls */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl">
                      <Filter className="h-5 w-5 sm:h-6 sm:w-6" /> Filter & Sort Positions
                    </CardTitle>
                    <CardDescription className="text-sm sm:text-base">Refine your view of liquidity positions.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <label htmlFor="protocol-filter" className="block text-sm font-medium text-gray-700 mb-1">
                          <Filter className="inline-block h-4 w-4 mr-1 text-gray-500" />
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger>Filter by Protocol</TooltipTrigger>
                              <TooltipContent>Show positions only from a selected protocol (DLMM, AMM, or Other).</TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </label>
                        <select
                          id="protocol-filter"
                          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                          value={selectedProtocol}
                          onChange={(e) => setSelectedProtocol(e.target.value as LiquidityType | 'ALL')}
                        >
                          <option value="ALL">All Protocols</option>
                          <option value={LiquidityType.DLMM}>DLMM</option>
                          <option value={LiquidityType.AMM}>AMM</option>
                          <option value={LiquidityType.OTHER}>Other</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="sort-by" className="block text-sm font-medium text-gray-700 mb-1">
                          <ArrowUp className="inline-block h-4 w-4 mr-1 text-gray-500" />
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger>Sort By</TooltipTrigger>
                              <TooltipContent>Order positions by Value, Fees Earned, or Protocol Type.</TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </label>
                        <select
                          id="sort-by"
                          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                          value={sortBy}
                          onChange={(e) => setSortBy(e.target.value as 'value' | 'fees' | 'type' | 'date')}
                        >
                          <option value="value">Value (USD)</option>
                          <option value="fees">Fees Earned (USD)</option>
                          <option value="type">Protocol Type</option>
                          {/* <option value="date">Date Opened</option> */}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="sort-order" className="block text-sm font-medium text-gray-700 mb-1">
                          <span className="flex items-center gap-1">
                            {sortOrder === 'asc' ? (
                              <ArrowUp className="h-4 w-4 text-gray-500" />
                            ) : (
                              <ArrowDown className="h-4 w-4 text-gray-500" />
                            )}
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger>Sort Order</TooltipTrigger>
                                <TooltipContent>Choose ascending or descending order for sorting.</TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </span>
                        </label>
                        <select
                          id="sort-order"
                          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                          value={sortOrder}
                          onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
                        >
                          <option value="desc">Descending</option>
                          <option value="asc">Ascending</option>
                        </select>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Individual Position Cards */}
                {filteredPositions.length > 0 ? (
                  <div className="space-y-4">
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mt-8">Your Liquidity Positions</h2>
                    {filteredPositions.map((position) => (
                      <Card key={position.positionAddress}>
                        <CardHeader>
                          <CardTitle className="flex flex-col sm:flex-row sm:items-center gap-2 text-lg sm:text-xl">
                            <span className={
                              `px-2.5 py-0.5 rounded-full text-xs font-medium
                            ${position.type === LiquidityType.DLMM ? 'bg-green-100 text-green-800' :
                                position.type === LiquidityType.AMM ? 'bg-purple-100 text-purple-800' :
                                  'bg-gray-100 text-gray-800'
                              }`
                            }>
                              <TooltipProvider>
                                <Tooltip>
                                  <TooltipTrigger>{position.type}</TooltipTrigger>
                                  <TooltipContent>
                                    {position.type === LiquidityType.DLMM ? 'Dynamic Liquidity Market Maker' :
                                      position.type === LiquidityType.AMM ? 'Automated Market Maker' : 'Other Protocol'}
                                  </TooltipContent>
                                </Tooltip>
                              </TooltipProvider>
                            </span>
                            <span className="mt-1 sm:mt-0">
                              {position.poolId || position.lpMintAddress || (position.positionAddress ?? '').slice(0, 8) + '...' + (position.positionAddress ?? '').slice(-4)}
                            </span>
                          </CardTitle>
                          <CardDescription className="text-sm sm:text-base">{position.description || 'Liquidity Pool Position'}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                            <div className="flex flex-col">
                              <span className="text-gray-500 flex items-center gap-1">
                                <WalletIcon className="h-4 w-4" />
                                <TooltipProvider>
                                  <Tooltip>
                                    <TooltipTrigger>Wallet</TooltipTrigger>
                                    <TooltipContent>The public address of the wallet holding this position.</TooltipContent>
                                  </Tooltip>
                                </TooltipProvider>
                              </span>
                              <span className="font-medium text-gray-900 break-all">{position.walletAddress}</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-gray-500 flex items-center gap-1">
                                <RefreshCcw className="h-4 w-4" />
                                <TooltipProvider>
                                  <Tooltip>
                                    <TooltipTrigger>Token Pair</TooltipTrigger>
                                    <TooltipContent>The pair of tokens in this liquidity pool (e.g., SOL/USDC).</TooltipContent>
                                  </Tooltip>
                                </TooltipProvider>
                              </span>
                              <span className="font-medium text-gray-900">
                                {position.tokenA?.symbol}/{position.tokenB?.symbol}
                              </span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-gray-500 flex items-center gap-1">
                                <DollarSign className="h-4 w-4" />
                                <TooltipProvider>
                                  <Tooltip>
                                    <TooltipTrigger>Total Value (USD)</TooltipTrigger>
                                    <TooltipContent>The current estimated USD value of your liquidity in this position.</TooltipContent>
                                  </Tooltip>
                                </TooltipProvider>
                              </span>
                              <span className="font-bold text-base text-blue-600">
                                ${
                                  formatNumber(Number(position.usdValue ?? 0))
                                }
                              </span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-gray-500 flex items-center gap-1">
                                <TrendingUp className="h-4 w-4" />
                                <TooltipProvider>
                                  <Tooltip>
                                    <TooltipTrigger>Cumulative Fees (USD)</TooltipTrigger>
                                    <TooltipContent>The total fees earned from this position in USD.</TooltipContent>
                                  </Tooltip>
                                </TooltipProvider>
                              </span>
                              <span className="font-bold text-base text-green-600">
                                ${
                                  formatNumber(Number(position.cumulativeFeesUsd ?? 0))
                                }
                              </span>
                            </div>
                            {/* DLMM Specifics */}
                            {position.type === LiquidityType.DLMM && (
                              <>
                                <div className="flex flex-col">
                                  <span className="text-gray-500 flex items-center gap-1">
                                    <Grid className="h-4 w-4" />
                                    <TooltipProvider>
                                      <Tooltip>
                                        <TooltipTrigger>Active Bins</TooltipTrigger>
                                        <TooltipContent>The number of active price bins in the DLMM position.</TooltipContent>
                                      </Tooltip>
                                    </TooltipProvider>
                                  </span>
                                  <span className="font-medium text-gray-900">{position.dlmmInfo?.activeBins ?? 'N/A'}</span>
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-gray-500 flex items-center gap-1">
                                    <Maximize className="h-4 w-4" />
                                    <TooltipProvider>
                                      <Tooltip>
                                        <TooltipTrigger>Bin Spread</TooltipTrigger>
                                        <TooltipContent>The percentage difference between the prices of adjacent bins.</TooltipContent>
                                      </Tooltip>
                                    </TooltipProvider>
                                  </span>
                                  <span className="font-medium text-gray-900">{position.dlmmInfo?.binStep ? `${position.dlmmInfo.binStep}%` : 'N/A'}</span>
                                </div>
                              </>
                            )}
                            {/* AMM Specifics */}
                            {position.type === LiquidityType.AMM && position.ammInfo && (
                              <>
                                <div className="flex flex-col">
                                  <span className="text-gray-500 flex items-center gap-1">
                                    <Database className="h-4 w-4" />
                                    <TooltipProvider>
                                      <Tooltip>
                                        <TooltipTrigger>Pool TVL (USD)</TooltipTrigger>
                                        <TooltipContent>The Total Value Locked in this Automated Market Maker pool in USD.</TooltipContent>
                                      </Tooltip>
                                    </TooltipProvider>
                                  </span>
                                  <span className="font-medium text-gray-900">
                                    ${
                                      formatNumber(Number(position.ammInfo.poolTvlUsd ?? 0))
                                    }
                                  </span>
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-gray-500 flex items-center gap-1">
                                    <Percent className="h-4 w-4" />
                                    <TooltipProvider>
                                      <Tooltip>
                                        <TooltipTrigger>Pool APR</TooltipTrigger>
                                        <TooltipContent>The Annual Percentage Rate of return for this pool.</TooltipContent>
                                      </Tooltip>
                                    </TooltipProvider>
                                  </span>
                                  <span className="font-medium text-gray-900">
                                    {
                                      formatNumber(Number(position.ammInfo.poolApr ?? 0))
                                    }%
                                  </span>
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-gray-500 flex items-center gap-1">
                                    <Share2 className="h-4 w-4" />
                                    <TooltipProvider>
                                      <Tooltip>
                                        <TooltipTrigger>LP Share</TooltipTrigger>
                                        <TooltipContent>Your share of the total liquidity in this pool.</TooltipContent>
                                      </Tooltip>
                                    </TooltipProvider>
                                  </span>
                                  <span className="font-medium text-gray-900">
                                    {
                                      formatNumber(Number(position.ammInfo.lpShare ?? 0))
                                    }%
                                  </span>
                                </div>
                              </>
                            )}
                          </div>

                          {/* Charts for individual positions (expand later) */}
                          {position.type === LiquidityType.DLMM && position.dlmmInfo?.binDistribution && position.dlmmInfo.binDistribution.length > 0 && (
                            <div className="mt-4">
                              <h4 className="text-base sm:text-lg font-semibold mb-2">Bin Distribution</h4>
                              <div className="h-40 sm:h-48">
                                <BinDistributionChart data={position.dlmmInfo.binDistribution ?? []} />
                              </div>
                            </div>
                          )}

                          {position.type === LiquidityType.AMM && position.ammInfo && (
                            <div className="mt-4">
                              <h4 className="text-base sm:text-lg font-semibold mb-2">AMM Pool Metrics</h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {position.ammInfo.historicalVolume?.volume24hUsd !== undefined && (
                                  <div className="h-40 sm:h-48">
                                    <VolumeChart
                                      data={[{ name: '24h Volume', value: Number(position.ammInfo.historicalVolume.volume24hUsd ?? 0) }]}
                                      title="24h Volume"
                                    />
                                  </div>
                                )}
                                {position.ammInfo.historicalVolume?.swapCount24h !== undefined && (
                                  <div className="h-40 sm:h-48">
                                    <VolumeChart
                                      data={[{ name: '24h Swaps', value: Number(position.ammInfo.historicalVolume.swapCount24h ?? 0) }]}
                                      title="24h Swap Count"
                                    />
                                  </div>
                                )}
                              </div>
                            </div>
                          )}

                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  liquidityData.totalPositions > 0 && !loading && (
                    <p className="text-center text-gray-500 mt-8 text-base sm:text-lg">
                      No positions match your current filter and sort criteria.
                    </p>
                  )
                )}
              </>
            )}

          </div>

          {/* Right Column: AI Copilot Section */}
          <div className="md:col-span-1 flex flex-col min-h-[400px] lg:min-h-[600px] xl:min-h-[700px]">
            <AICopilotChat
              portfolio={liquidityData?.analysis || {}}
              onSendMessage={handleSendMessage}
              messages={chatMessages}
              loading={aiLoading}
            />
          </div>
        </div>
      </div>
    </div>
  )
}