"use client"

import { useState } from "react"
import { Topbar } from "@/components/topbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Printer, Download, Eye, Calendar } from "lucide-react"
import { format } from "date-fns"

// Mock receipt data
const mockReceipts = [
  {
    id: "#001",
    customer: "John Doe",
    phone: "+1 (555) 123-4567",
    items: [
      { name: "Latte", quantity: 2, price: 5.5 },
      { name: "Croissant", quantity: 1, price: 3.5 },
    ],
    subtotal: 14.5,
    tax: 1.16,
    total: 15.66,
    paymentMethod: "Card",
    orderTime: new Date("2024-01-15T10:30:00"),
    completedTime: new Date("2024-01-15T10:35:00"),
    status: "completed",
  },
  {
    id: "#002",
    customer: "Sarah Smith",
    phone: "+1 (555) 987-6543",
    items: [
      { name: "Cappuccino", quantity: 1, price: 4.75 },
      { name: "Blueberry Muffin", quantity: 1, price: 3.25 },
    ],
    subtotal: 8.0,
    tax: 0.64,
    total: 8.64,
    paymentMethod: "Cash",
    orderTime: new Date("2024-01-15T10:25:00"),
    completedTime: new Date("2024-01-15T10:30:00"),
    status: "completed",
  },
  {
    id: "#003",
    customer: "Mike Johnson",
    phone: "+1 (555) 456-7890",
    items: [{ name: "Americano", quantity: 3, price: 3.5 }],
    subtotal: 10.5,
    tax: 0.84,
    total: 11.34,
    paymentMethod: "Card",
    orderTime: new Date("2024-01-15T10:20:00"),
    completedTime: new Date("2024-01-15T10:25:00"),
    status: "completed",
  },
]

interface Receipt {
  id: string
  customer: string
  phone: string
  items: Array<{ name: string; quantity: number; price: number }>
  subtotal: number
  tax: number
  total: number
  paymentMethod: string
  orderTime: Date
  completedTime: Date
  status: string
}

function ReceiptPreview({ receipt }: { receipt: Receipt }) {
  return (
    <div className="max-w-sm mx-auto bg-white text-black p-6 font-mono text-sm border">
      {/* Header */}
      <div className="text-center mb-4">
        <h1 className="text-lg font-bold">COFFEE SHOP POS</h1>
        <p className="text-xs">123 Main Street</p>
        <p className="text-xs">Coffee City, CC 12345</p>
        <p className="text-xs">Phone: (555) 123-CAFE</p>
      </div>

      <div className="border-t border-dashed border-black my-2"></div>

      {/* Order Info */}
      <div className="mb-4">
        <p className="text-xs">Order: {receipt.id}</p>
        <p className="text-xs">Customer: {receipt.customer}</p>
        {receipt.phone && <p className="text-xs">Phone: {receipt.phone}</p>}
        <p className="text-xs">Date: {format(receipt.orderTime, "MM/dd/yyyy")}</p>
        <p className="text-xs">Time: {format(receipt.orderTime, "hh:mm a")}</p>
        <p className="text-xs">Completed: {format(receipt.completedTime, "hh:mm a")}</p>
      </div>

      <div className="border-t border-dashed border-black my-2"></div>

      {/* Items */}
      <div className="mb-4">
        {receipt.items.map((item, index) => (
          <div key={index} className="flex justify-between mb-1">
            <div className="flex-1">
              <p className="text-xs">{item.name}</p>
              <p className="text-xs text-gray-600">
                {item.quantity} x ${item.price.toFixed(2)}
              </p>
            </div>
            <p className="text-xs">${(item.quantity * item.price).toFixed(2)}</p>
          </div>
        ))}
      </div>

      <div className="border-t border-dashed border-black my-2"></div>

      {/* Totals */}
      <div className="mb-4">
        <div className="flex justify-between text-xs mb-1">
          <span>Subtotal:</span>
          <span>${receipt.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-xs mb-1">
          <span>Tax (8%):</span>
          <span>${receipt.tax.toFixed(2)}</span>
        </div>
        <div className="border-t border-black my-1"></div>
        <div className="flex justify-between font-bold">
          <span>TOTAL:</span>
          <span>${receipt.total.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-xs mt-1">
          <span>Payment:</span>
          <span>{receipt.paymentMethod}</span>
        </div>
      </div>

      <div className="border-t border-dashed border-black my-2"></div>

      {/* Footer */}
      <div className="text-center text-xs">
        <p className="mb-1">Thank you for your business!</p>
        <p className="mb-1">Visit us again soon</p>
        <p>Follow us @coffeeshoppos</p>
      </div>
    </div>
  )
}

export default function ReceiptsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedReceipt, setSelectedReceipt] = useState<Receipt | null>(null)
  const [receipts] = useState(mockReceipts)

  const filteredReceipts = receipts.filter(
    (receipt) =>
      receipt.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      receipt.id.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handlePrint = (receipt: Receipt) => {
    setSelectedReceipt(receipt)
    // In a real app, this would trigger the print dialog
    setTimeout(() => {
      window.print()
    }, 100)
  }

  const handleDownload = (receipt: Receipt) => {
    // In a real app, this would generate and download a PDF
    console.log("Downloading receipt:", receipt.id)
    alert(`Receipt ${receipt.id} downloaded successfully!`)
  }

  return (
    <div className="flex flex-col h-full">
      <Topbar />

      <div className="flex-1 p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">Receipt Management</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search receipts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Receipt List */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Receipts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 max-h-96 overflow-y-auto">
                {filteredReceipts.map((receipt) => (
                  <div key={receipt.id} className="p-4 bg-muted/50 rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{receipt.id}</h3>
                        <p className="text-sm text-muted-foreground">{receipt.customer}</p>
                        <p className="text-xs text-muted-foreground">
                          {format(receipt.completedTime, "MMM dd, yyyy 'at' hh:mm a")}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">${receipt.total.toFixed(2)}</p>
                        <Badge variant="outline">{receipt.paymentMethod}</Badge>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedReceipt(receipt)}
                        className="bg-transparent"
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        Preview
                      </Button>
                      <Button size="sm" onClick={() => handlePrint(receipt)}>
                        <Printer className="h-4 w-4 mr-2" />
                        Print
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDownload(receipt)}
                        className="bg-transparent"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        PDF
                      </Button>
                    </div>
                  </div>
                ))}

                {filteredReceipts.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No receipts found matching your search.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Receipt Preview */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Receipt Preview</CardTitle>
              </CardHeader>
              <CardContent>
                {selectedReceipt ? (
                  <div className="space-y-4">
                    <ReceiptPreview receipt={selectedReceipt} />
                    <div className="flex gap-2 justify-center">
                      <Button onClick={() => handlePrint(selectedReceipt)}>
                        <Printer className="h-4 w-4 mr-2" />
                        Print Receipt
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => handleDownload(selectedReceipt)}
                        className="bg-transparent"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Download PDF
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Select a receipt to preview</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-receipt,
          .print-receipt * {
            visibility: visible;
          }
          .print-receipt {
            position: absolute;
            left: 0;
            top: 0;
          }
        }
      `}</style>
    </div>
  )
}
