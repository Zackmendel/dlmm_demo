'use client'

import React from 'react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { LiquidityPosition, LiquidityType } from '../../lib/liquidity'
import { formatNumber } from '../../lib/utils'

interface LiquidityChartsProps {
  positions: LiquidityPosition[]
}

// Colors for different protocols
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

export function ProtocolDistributionChart({
  data
}: { data: { name: string; value: number; color?: string; }[] }) {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const chartData = payload[0].payload;
      return (
        <div className="bg-white p-3 border rounded-lg shadow-lg">
          <p className="font-medium">{chartData.name}</p>
          <p className="text-sm text-gray-600">
            Positions: {chartData.value}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Protocol Distribution</CardTitle>
        <CardDescription>Distribution of liquidity positions across protocols</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color || PROTOCOL_COLORS[entry.name as LiquidityType]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function FeesOverTimeChart({
  data
}: { data: { date: string; fees: number }[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Fees Earned Over Time</CardTitle>
        <CardDescription>Historical fees earned from all liquidity positions</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => {
                const date = new Date(value)
                return `${date.getMonth() + 1}/${date.getDate()}`
              }}
            />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip 
              labelFormatter={(value) => `Date: ${value}`}
              formatter={(value: number) => [`$${formatNumber(value)}`, 'Fees']}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="fees" 
              stroke="#10b981" 
              strokeWidth={2}
              dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
              name="Daily Fees Earned"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function PnLChart({
  data
}: { data: { date: string; pnl: number }[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Profit & Loss Over Time</CardTitle>
        <CardDescription>Portfolio P&L performance across all positions</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => {
                const date = new Date(value)
                return `${date.getMonth() + 1}/${date.getDate()}`
              }}
            />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip 
              labelFormatter={(value) => `Date: ${value}`}
              formatter={(value: number, name: string) => [
                `${value >= 0 ? '+' : ''}$${formatNumber(value)}`, 
                name
              ]}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="pnl" 
              stroke="#ef4444" 
              strokeWidth={2}
              dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
              name="P&L"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function VolumeChart({
  data,
  title
}: { data: { name: string; value: number }[]; title: string; }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>Trading volume across all pool positions</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 12 }}
            />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip 
              labelFormatter={(value) => `Date: ${value}`}
              formatter={(value: number) => [`$${formatNumber(value)}`, 'Volume']}
            />
            <Legend />
            <Bar 
              dataKey="value" 
              fill="#3b82f6" 
              name="Daily Volume"
              radius={[2, 2, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function BinDistributionChart({
  data
}: { data: { binId: number; liquidity: number; tokenX: number; tokenY: number }[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>DLMM Bin Distribution</CardTitle>
        <CardDescription>Liquidity distribution across DLMM bins</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="binId" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip 
              formatter={(value: number, name: string) => [formatNumber(value), name]}
            />
            <Legend />
            <Bar dataKey="tokenX" stackId="a" fill="#10b981" name="Token X" />
            <Bar dataKey="tokenY" stackId="a" fill="#3b82f6" name="Token Y" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function PositionValueChart({
  data
}: { data: { protocol: LiquidityType; value: number; positions: number }[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Liquidity Value by Protocol</CardTitle>
        <CardDescription>Total liquidity value across different protocols</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="protocol" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip 
              formatter={(value: number, name: string) => {
                if (name === 'value') return [`$${formatNumber(value)}`, 'Liquidity Value'];
                return [value, 'Positions'];
              }}
            />
            <Legend />
            <Bar 
              dataKey="value" 
              fill="#10b981" 
              name="Liquidity Value ($)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
