import { NextRequest, NextResponse } from 'next/server'
import { fetchUserPositions, fetchBasicPoolInfo } from '../../../lib/dlmm'
import { isValidSolanaAddress } from '../../../lib/utils'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const walletAddress = searchParams.get('wallet')
    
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
    
    console.log(`Fetching DLMM positions for wallet: ${walletAddress}`)
    
    const positions = await fetchUserPositions(walletAddress)
    
    return NextResponse.json({
      success: true,
      wallet: walletAddress,
      positionsCount: positions.length,
      positions
    })
  } catch (error) {
    console.error('Error in positions API:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to fetch positions',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { walletAddress } = body
    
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
    
    console.log(`Fetching DLMM positions for wallet: ${walletAddress}`)
    
    const positions = await fetchUserPositions(walletAddress)
    
    return NextResponse.json({
      success: true,
      wallet: walletAddress,
      positionsCount: positions.length,
      positions
    })
  } catch (error) {
    console.error('Error in positions API:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to fetch positions',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
