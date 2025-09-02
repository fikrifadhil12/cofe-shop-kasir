import { NextResponse } from "next/server";
import { query } from "@/lib/db";

export async function GET() {
  try {
    const result = await query(`
      SELECT 
        id AS history_id,
        order_id,
        status,
        notes,
        created_at,
        invoice_number,
        customer_name,
        customer_phone,
        payment_method,
        total_amount,
        order_type,
        table_no
    FROM order_history
    ORDER BY created_at DESC
    `);

    return NextResponse.json({ success: true, data: result.rows });
  } catch (error: any) {
    console.error("Error fetching history:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
