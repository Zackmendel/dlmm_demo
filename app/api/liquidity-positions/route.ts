import { NextRequest, NextResponse } from 'next/server'
import { analyzeLiquidityPositions, LiquidityType } from '../../../lib/liquidity'
import { isValidSolanaAddress } from '../../../lib/utils'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const walletAddress = searchParams.get('wallet')
    const type = searchParams.get('type') as LiquidityType | null
    
    if (!walletAddress) {
      return NextResponse.json(
        { error: 'Wallet address is required' },
        { status: 400 }
      )
    }
    
    if (!isValidSolanaAddress(walletAddress)) {
      return NextResponse.json(
        { error: 'Invalid Solana wallet address format' },
        { status: 400 }
      )
    }
    
    console.log(`Fetching all liquidity positions for wallet: ${walletAddress}`)
    if (type) {
      console.log(`Filtering for position type: ${type}`)
    }
    
    const analysis = await analyzeLiquidityPositions(walletAddress)
    
    // Filter by type if specified
    let filteredAnalysis = analysis
    if (type && Object.values(LiquidityType).includes(type)) {
      filteredAnalysis = {
        ...analysis,
        positions: analysis.positions.filter(position => position.type === type),
        totalPositions: analysis.positions.filter(position => position.type === type).length
      }
    }
    
    return NextResponse.json({
      success: true,
      wallet: walletAddress,
      totalPositions: filteredAnalysis.totalPositions,
      positionsByType: filteredAnalysis.positionsByType,
      activeProtocols: filteredAnalysis.summary.activeProtocols,
      analysis: filteredAnalysis
    })
  } catch (error) {
    console.error('Error in liquidity positions API:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to fetch liquidity positions',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { walletAddress, type } = body
    
    if (!walletAddress) {
      return NextResponse.json(
        { error: 'Wallet address is required' },
        { status: 400 }
      )
    }
    
    if (!isValidSolanaAddress(walletAddress)) {
      return NextResponse.json(
        { error: 'Invalid Solana wallet address format' },
        { status: 400 }
      )
    }
    
    console.log(`Fetching all liquidity positions for wallet: ${walletAddress}`)
    if (type) {
      console.log(`Filtering for position type: ${type}`)
    }
    
    const analysis = await analyzeLiquidityPositions(walletAddress)
    
    // Filter by type if specified
    let filteredAnalysis = analysis
    if (type && Object.values(LiquidityType).includes(type)) {
      filteredAnalysis = {
        ...analysis,
        positions: analysis.positions.filter(position => position.type === type),
        totalPositions: analysis.positions.filter(position => position.type === type).length
      }
    }
    
    return NextResponse.json({
      success: true,
      wallet: walletAddress,
      totalPositions: filteredAnalysis.totalPositions,
      positionsByType: filteredAnalysis.positionsByType,
      activeProtocols: filteredAnalysis.summary.activeProtocols,
      analysis: filteredAnalysis
    })
  } catch (error) {
    console.error('Error in liquidity positions API:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to fetch liquidity positions',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
