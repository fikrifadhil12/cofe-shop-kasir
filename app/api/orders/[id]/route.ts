import { type NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { status } = body;
    const orderId = params.id;

    // update status order
    const result = await query(
      "UPDATE orders SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *",
      [status, orderId]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { success: false, error: "Order not found" },
        { status: 404 }
      );
    }

    const order = result.rows[0];

    // 🔹 Jika completed → pindahkan ke history
    if (status === "completed") {
      await query(
        `INSERT INTO order_history (order_id, status, notes, created_at)
         VALUES ($1, $2, $3, NOW())`,
        [order.id, "completed", "Order completed"]
      );

      await query("DELETE FROM order_items WHERE order_id = $1", [order.id]);
      await query("DELETE FROM orders WHERE id = $1", [order.id]);
    }

    return NextResponse.json({
      success: true,
      data: order,
    });
  } catch (error) {
    console.error("Error updating order:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update order" },
      { status: 500 }
    );
  }
}
