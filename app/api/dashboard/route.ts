import { NextResponse } from "next/server";
import { query } from "@/lib/db";

export async function GET() {
  try {
    // Get today's date
    const today = new Date().toISOString().split("T")[0];

    // Daily revenue
    const revenueResult = await query(
      `
      SELECT COALESCE(SUM(total_amount), 0) as daily_revenue
      FROM orders 
      WHERE DATE(created_at) = $1 AND status = 'completed'
    `,
      [today]
    );

    // Order counts by status
    const ordersResult = await query(
      `
      SELECT 
        COUNT(*) FILTER (WHERE DATE(created_at) = $1) as daily_orders,
        COUNT(*) FILTER (WHERE status = 'pending') as pending_orders,
        COUNT(*) FILTER (WHERE status = 'preparing') as preparing_orders,
        COUNT(*) FILTER (WHERE status = 'ready') as ready_orders
      FROM orders
    `,
      [today]
    );

    // Recent orders
    const recentOrdersResult = await query(`
      SELECT id, customer_name, total_amount, status, created_at
      FROM orders 
      ORDER BY created_at DESC 
      LIMIT 5
    `);

    // Weekly revenue trend
    const weeklyRevenueResult = await query(`
      SELECT 
        DATE(created_at) as date,
        COALESCE(SUM(total_amount), 0) as revenue
      FROM orders 
      WHERE created_at >= CURRENT_DATE - INTERVAL '7 days'
        AND status = 'completed'
      GROUP BY DATE(created_at)
      ORDER BY date
    `);

    // Hitung average order, items sold, customers served (contoh placeholder)
    const todayRevenue = Number.parseFloat(revenueResult.rows[0].daily_revenue);
    const todayOrders = Number.parseInt(ordersResult.rows[0].daily_orders);

    const averageOrder = todayOrders > 0 ? todayRevenue / todayOrders : 0;
    const itemsSold = todayOrders; // sementara pakai jumlah order = item
    const customersServed = todayOrders; // asumsi 1 order = 1 customer

    return NextResponse.json({
      success: true,
      data: {
        todayRevenue,
        todayOrders,
        pendingOrders: Number.parseInt(ordersResult.rows[0].pending_orders),
        preparingOrders: Number.parseInt(ordersResult.rows[0].preparing_orders),
        readyOrders: Number.parseInt(ordersResult.rows[0].ready_orders),
        averageOrder,
        itemsSold,
        customersServed,
        revenueChange: "+0%", // bisa diganti logika growth dibanding kemarin
        ordersChange: "+0%", // idem
        recentOrders: recentOrdersResult.rows,
        weeklyRevenue: weeklyRevenueResult.rows,
      },
    });
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch dashboard data" },
      { status: 500 }
    );
  }
}
