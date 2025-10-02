import { NextRequest, NextResponse } from 'next/server'
import { getLiquidityProviders } from '../../../lib/dlmm'
import { isValidSolanaAddress } from '../../../lib/utils'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const poolAddress = searchParams.get('pool')
    
    if (!poolAddress) {
      return NextResponse.json(
        { error: 'Pool address is required' },
        { status: 400 }
      )
    }
    
    if (!isValidSolanaAddress(poolAddress)) {
      return NextResponse.json(
        { error: 'Invalid Solana pool address format' },
        { status: 400 }
      )
    }
    
    console.log(`Fetching liquidity providers for pool: ${poolAddress}`)
    
    const result = await getLiquidityProviders(poolAddress)
    
    if (result.error) {
      return NextResponse.json(
        { 
          error: 'Failed to fetch liquidity providers',
          details: result.error
        },
        { status: 500 }
      )
    }
    
    return NextResponse.json({
      success: true,
      poolAddress: result.poolAddress,
      totalProviders: result.totalProviders,
      liquidityProviders: result.liquidityProviders
    })
  } catch (error) {
    console.error('Error in liquidity providers API:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to fetch liquidity providers',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { poolAddress } = body
    
    if (!poolAddress) {
      return NextResponse.json(
        { error: 'Pool address is required' },
        { status: 400 }
      )
    }
    
    if (!isValidSolanaAddress(poolAddress)) {
      return NextResponse.json(
        { error: 'Invalid Solana pool address format' },
        { status: 400 }
      )
    }
    
    console.log(`Fetching liquidity providers for pool: ${poolAddress}`)
    
    const result = await getLiquidityProviders(poolAddress)
    
    if (result.error) {
      return NextResponse.json(
        { 
          error: 'Failed to fetch liquidity providers',
          details: result.error
        },
        { status: 500 }
      )
    }
    
    return NextResponse.json({
      success: true,
      poolAddress: result.poolAddress,
      totalProviders: result.totalProviders,
      liquidityProviders: result.liquidityProviders
    })
  } catch (error) {
    console.error('Error in liquidity providers API:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to fetch liquidity providers',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
