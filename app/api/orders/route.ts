import { NextRequest, NextResponse } from "next/server";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : undefined,
});

// ================== GET ALL ORDERS ==================
export async function GET() {
  const client = await pool.connect();
  try {
    const query = `
      SELECT 
        o.id AS order_id,
        o.invoice_number,
        o.user_id,
        o.status,
        o.subtotal,
        o.delivery_fee,
        o.total_amount,
        o.payment_method,
        o.order_type,
        o.customer_name,
        o.customer_email,
        o.customer_phone,
        o.delivery_address,
        o.table_no,
        o.customer_notes,
        o.created_at,
        o.updated_at,
        COALESCE(
          json_agg(
            json_build_object(
              'id', oi.id,
              'product_id', oi.product_id,
              'quantity', oi.quantity,
              'price', oi.price,
              'customizations', oi.customizations,
              'product_name', p.name,
              'image_url', p.image_url
            )
          ) FILTER (WHERE oi.id IS NOT NULL), '[]'
        ) AS items
      FROM orders o
      LEFT JOIN order_items oi ON o.id = oi.order_id
      LEFT JOIN products p ON oi.product_id = p.id
      GROUP BY o.id
      ORDER BY o.created_at DESC
    `;

    const result = await client.query(query);
    return NextResponse.json({ success: true, data: result.rows });
  } catch (error: any) {
    console.error("❌ Error fetching orders:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  } finally {
    client.release();
  }
}

// ================== CREATE ORDER ==================
export async function POST(req: NextRequest) {
  const client = await pool.connect();
  try {
    const body = await req.json();

    const {
      user_id = null,
      status = "pending",
      subtotal = 0,
      delivery_fee = 0,
      total_amount = 0,
      payment_method = "cash",
      order_type = null,
      customer_name = null,
      customer_email = null,
      customer_phone = null,
      delivery_address = null,
      table_no = null,
      customer_notes = null,
      items = [],
    } = body;

    if (!Array.isArray(items)) {
      return NextResponse.json(
        { success: false, error: "Items must be an array" },
        { status: 400 }
      );
    }

    await client.query("BEGIN");

    // 🔹 Generate invoice_number otomatis (contoh: INV-20250902-1234)
    const today = new Date();
    const dateStr = today.toISOString().split("T")[0].replace(/-/g, ""); // YYYYMMDD
    const invoice_number = `INV-${dateStr}-${Math.floor(Math.random() * 10000)}`;

    // Insert order
    const orderResult = await client.query(
      `
      INSERT INTO orders (
        invoice_number, user_id, status, subtotal, delivery_fee, total_amount,
        payment_method, order_type, customer_name, customer_email,
        customer_phone, delivery_address, table_no, customer_notes
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
      RETURNING *
      `,
      [
        invoice_number,
        user_id,
        status,
        subtotal,
        delivery_fee,
        total_amount,
        payment_method,
        order_type,
        customer_name,
        customer_email,
        customer_phone,
        delivery_address,
        table_no,
        customer_notes,
      ]
    );

    const order = orderResult.rows[0];

    // Insert order_items jika ada
    if (items.length > 0) {
      for (const item of items) {
        await client.query(
          `
          INSERT INTO order_items (order_id, product_id, quantity, price, customizations)
          VALUES ($1, $2, $3, $4, $5)
          `,
          [
            order.id,
            item.product_id,
            item.quantity,
            item.price,
            item.customizations ? JSON.stringify(item.customizations) : null,
          ]
        );
      }
    }

    // Ambil order terbaru dengan items + product info
    const orderWithItemsResult = await client.query(
      `
      SELECT 
        o.id AS order_id,
        o.invoice_number,
        o.user_id,
        o.status,
        o.subtotal,
        o.delivery_fee,
        o.total_amount,
        o.payment_method,
        o.order_type,
        o.customer_name,
        o.customer_email,
        o.customer_phone,
        o.delivery_address,
        o.table_no,
        o.customer_notes,
        o.created_at,
        o.updated_at,
        COALESCE(
          json_agg(
            json_build_object(
              'id', oi.id,
              'product_id', oi.product_id,
              'quantity', oi.quantity,
              'price', oi.price,
              'customizations', oi.customizations,
              'product_name', p.name,
              'image_url', p.image_url
            )
          ) FILTER (WHERE oi.id IS NOT NULL), '[]'
        ) AS items
      FROM orders o
      LEFT JOIN order_items oi ON o.id = oi.order_id
      LEFT JOIN products p ON oi.product_id = p.id
      WHERE o.id = $1
      GROUP BY o.id
      `,
      [order.id]
    );

    await client.query("COMMIT");

    return NextResponse.json({
      success: true,
      order: orderWithItemsResult.rows[0],
    });
  } catch (error: any) {
    await client.query("ROLLBACK");
    console.error("❌ Error creating order:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  } finally {
    client.release();
  }
}
