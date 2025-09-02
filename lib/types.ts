/* ================= ORDER ITEMS ================= */
export interface OrderItem {
  id: number; // id dari order_items
  product_id: number; // id produk
  quantity: number; // jumlah produk
  price: number; // harga per item
  customizations?: any; // opsi tambahan (bisa JSON / nullable)
  product_name: string; // nama produk
  image_url: string | null; // url gambar produk
}

/* ================= ORDER ================= */
export interface Order {
  order_id: number;
  invoice_number: string; // 🔹 tambah ini
  user_id: number | null;
  status: string;
  subtotal: number;
  delivery_fee: number;
  total_amount: number;
  payment_method: string;
  order_type: "dine-in" | "takeaway" | "delivery" | null;
  customer_name: string | null;
  customer_email: string | null;
  customer_phone: string | null;
  delivery_address: string | null;
  table_no: string | null;
  customer_notes: string | null;
  created_at: string;
  updated_at: string;
  items: {
    id: number;
    product_id: number;
    quantity: number;
    price: number;
    customizations: any;
    product_name: string;
    image_url: string | null;
  }[];
}
