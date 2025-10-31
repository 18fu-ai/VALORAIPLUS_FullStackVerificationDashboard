import { type NextRequest, NextResponse } from "next/server"

export const runtime = "edge"

interface TradingData {
  tokens: Array<{
    symbol: string
    name: string
    price: number
    change24h: number
    volume24h: number
    marketCap: number
    priceHistory: Array<{ time: string; price: number; volume: number }>
  }>
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const symbol = searchParams.get("symbol")

    console.log("[v0] Valor Ai+//e API: Trading data requested", { symbol })

    // Generate realistic price history data
    const generatePriceHistory = (basePrice: number, volatility: number) => {
      const history = []
      let currentPrice = basePrice

      for (let i = 23; i >= 0; i--) {
        const change = (Math.random() - 0.5) * volatility
        currentPrice = currentPrice * (1 + change)
        history.push({
          time: `${i}h`,
          price: Number.parseFloat(currentPrice.toFixed(2)),
          volume: Math.floor(Math.random() * 1000000) + 500000,
        })
      }
      return history
    }

    const tradingData: TradingData = {
      tokens: [
        {
          symbol: "ETH",
          name: "Ethereum",
          price: 3632.45,
          change24h: 2.34,
          volume24h: 28934567890,
          marketCap: 436789012345,
          priceHistory: generatePriceHistory(3632.45, 0.02),
        },
        {
          symbol: "BTC",
          name: "Bitcoin",
          price: 99567.89,
          change24h: -1.23,
          volume24h: 45678901234,
          marketCap: 1956789012345,
          priceHistory: generatePriceHistory(99567.89, 0.015),
        },
        {
          symbol: "USDC",
          name: "USD Coin",
          price: 1.0,
          change24h: 0.01,
          volume24h: 8934567890,
          marketCap: 34567890123,
          priceHistory: generatePriceHistory(1.0, 0.001),
        },
        {
          symbol: "VALOR",
          name: "Valor Token",
          price: 0.22,
          change24h: 5.67,
          volume24h: 2345678,
          marketCap: 220000000,
          priceHistory: generatePriceHistory(0.22, 0.04),
        },
        {
          symbol: "SOL",
          name: "Solana",
          price: 142.67,
          change24h: 3.45,
          volume24h: 3456789012,
          marketCap: 67890123456,
          priceHistory: generatePriceHistory(142.67, 0.03),
        },
        {
          symbol: "MATIC",
          name: "Polygon",
          price: 0.89,
          change24h: -2.11,
          volume24h: 567890123,
          marketCap: 8901234567,
          priceHistory: generatePriceHistory(0.89, 0.025),
        },
        {
          symbol: "AVAX",
          name: "Avalanche",
          price: 38.92,
          change24h: 1.78,
          volume24h: 789012345,
          marketCap: 15678901234,
          priceHistory: generatePriceHistory(38.92, 0.028),
        },
        {
          symbol: "LINK",
          name: "Chainlink",
          price: 15.43,
          change24h: -0.89,
          volume24h: 890123456,
          marketCap: 9012345678,
          priceHistory: generatePriceHistory(15.43, 0.022),
        },
      ],
    }

    // Filter by symbol if provided
    if (symbol) {
      const token = tradingData.tokens.find((t) => t.symbol === symbol.toUpperCase())
      if (!token) {
        return NextResponse.json({ success: false, error: `Token ${symbol} not found` }, { status: 404 })
      }
      return NextResponse.json({
        success: true,
        data: token,
        timestamp: new Date().toISOString(),
      })
    }

    return NextResponse.json({
      success: true,
      data: tradingData,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("[v0] Valor Ai+//e API Error:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch trading data" }, { status: 500 })
  }
}
