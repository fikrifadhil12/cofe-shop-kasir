import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const startDate =
      searchParams.get("start_date") || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
    const endDate = searchParams.get("end_date") || new Date().toISOString().split("T")[0]

    // Sales overview
    const salesResult = await query(
      `
      SELECT 
        DATE(created_at) as date,
        COUNT(*) as orders,
        COALESCE(SUM(total_amount), 0) as revenue
      FROM orders 
      WHERE DATE(created_at) BETWEEN $1 AND $2
        AND status = 'completed'
      GROUP BY DATE(created_at)
      ORDER BY date
    `,
      [startDate, endDate],
    )

    // Payment methods
    const paymentResult = await query(
      `
      SELECT 
        payment_method,
        COUNT(*) as count,
        COALESCE(SUM(total_amount), 0) as total
      FROM orders 
      WHERE DATE(created_at) BETWEEN $1 AND $2
        AND status = 'completed'
      GROUP BY payment_method
    `,
      [startDate, endDate],
    )

    // Hourly sales pattern
    const hourlyResult = await query(
      `
      SELECT 
        EXTRACT(HOUR FROM created_at) as hour,
        COUNT(*) as orders,
        COALESCE(SUM(total_amount), 0) as revenue
      FROM orders 
      WHERE DATE(created_at) BETWEEN $1 AND $2
        AND status = 'completed'
      GROUP BY EXTRACT(HOUR FROM created_at)
      ORDER BY hour
    `,
      [startDate, endDate],
    )

    return NextResponse.json({
      success: true,
      data: {
        sales_overview: salesResult.rows,
        payment_methods: paymentResult.rows,
        hourly_sales: hourlyResult.rows,
      },
    })
  } catch (error) {
    console.error("Error fetching reports:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch reports" }, { status: 500 })
  }
}
