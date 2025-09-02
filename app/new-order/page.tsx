"use client"

import { useState } from "react"
import { Topbar } from "@/components/topbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Minus, Trash2, ShoppingCart, CreditCard, Banknote } from "lucide-react"

// Mock menu data
const menuCategories = [
  {
    name: "Coffee",
    items: [
      { id: 1, name: "Espresso", price: 2.5, category: "Coffee" },
      { id: 2, name: "Americano", price: 3.5, category: "Coffee" },
      { id: 3, name: "Latte", price: 5.5, category: "Coffee" },
      { id: 4, name: "Cappuccino", price: 4.75, category: "Coffee" },
      { id: 5, name: "Mocha", price: 5.25, category: "Coffee" },
      { id: 6, name: "Macchiato", price: 4.5, category: "Coffee" },
    ],
  },
  {
    name: "Tea",
    items: [
      { id: 7, name: "Green Tea", price: 3.0, category: "Tea" },
      { id: 8, name: "Earl Grey", price: 3.25, category: "Tea" },
      { id: 9, name: "Chamomile", price: 3.0, category: "Tea" },
      { id: 10, name: "Chai Latte", price: 4.5, category: "Tea" },
    ],
  },
  {
    name: "Pastries",
    items: [
      { id: 11, name: "Croissant", price: 3.5, category: "Pastries" },
      { id: 12, name: "Blueberry Muffin", price: 3.25, category: "Pastries" },
      { id: 13, name: "Chocolate Chip Cookie", price: 2.75, category: "Pastries" },
      { id: 14, name: "Danish", price: 4.0, category: "Pastries" },
    ],
  },
  {
    name: "Sandwiches",
    items: [
      { id: 15, name: "Turkey Club", price: 8.5, category: "Sandwiches" },
      { id: 16, name: "BLT", price: 7.75, category: "Sandwiches" },
      { id: 17, name: "Grilled Cheese", price: 6.5, category: "Sandwiches" },
      { id: 18, name: "Veggie Wrap", price: 7.25, category: "Sandwiches" },
    ],
  },
]

interface OrderItem {
  id: number
  name: string
  price: number
  quantity: number
  notes?: string
}

export default function NewOrderPage() {
  const [selectedCategory, setSelectedCategory] = useState("Coffee")
  const [orderItems, setOrderItems] = useState<OrderItem[]>([])
  const [customerName, setCustomerName] = useState("")
  const [customerPhone, setCustomerPhone] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("")
  const [orderNotes, setOrderNotes] = useState("")

  const addToOrder = (item: { id: number; name: string; price: number }) => {
    const existingItem = orderItems.find((orderItem) => orderItem.id === item.id)
    if (existingItem) {
      setOrderItems(
        orderItems.map((orderItem) =>
          orderItem.id === item.id ? { ...orderItem, quantity: orderItem.quantity + 1 } : orderItem,
        ),
      )
    } else {
      setOrderItems([...orderItems, { ...item, quantity: 1 }])
    }
  }

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      setOrderItems(orderItems.filter((item) => item.id !== id))
    } else {
      setOrderItems(orderItems.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
    }
  }

  const removeItem = (id: number) => {
    setOrderItems(orderItems.filter((item) => item.id !== id))
  }

  const updateItemNotes = (id: number, notes: string) => {
    setOrderItems(orderItems.map((item) => (item.id === id ? { ...item, notes } : item)))
  }

  const calculateTotal = () => {
    return orderItems.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const calculateTax = () => {
    return calculateTotal() * 0.08 // 8% tax
  }

  const calculateFinalTotal = () => {
    return calculateTotal() + calculateTax()
  }

  const handleSubmitOrder = () => {
    if (orderItems.length === 0) {
      alert("Please add items to the order")
      return
    }
    if (!customerName.trim()) {
      alert("Please enter customer name")
      return
    }
    if (!paymentMethod) {
      alert("Please select payment method")
      return
    }

    // Here you would typically send the order to your backend
    console.log("Order submitted:", {
      customer: { name: customerName, phone: customerPhone },
      items: orderItems,
      paymentMethod,
      notes: orderNotes,
      totals: {
        subtotal: calculateTotal(),
        tax: calculateTax(),
        total: calculateFinalTotal(),
      },
    })

    // Reset form
    setOrderItems([])
    setCustomerName("")
    setCustomerPhone("")
    setPaymentMethod("")
    setOrderNotes("")
    alert("Order created successfully!")
  }

  return (
    <div className="flex flex-col h-full">
      <Topbar />

      <div className="flex-1 p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
          {/* Menu Items */}
          <div className="lg:col-span-2 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Menu</CardTitle>
                <div className="flex gap-2 flex-wrap">
                  {menuCategories.map((category) => (
                    <Button
                      key={category.name}
                      variant={selectedCategory === category.name ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category.name)}
                      className={selectedCategory !== category.name ? "bg-transparent" : ""}
                    >
                      {category.name}
                    </Button>
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {menuCategories
                    .find((cat) => cat.name === selectedCategory)
                    ?.items.map((item) => (
                      <Card key={item.id} className="cursor-pointer hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-medium text-foreground">{item.name}</h3>
                            <Badge variant="secondary">${item.price.toFixed(2)}</Badge>
                          </div>
                          <Button size="sm" onClick={() => addToOrder(item)} className="w-full">
                            <Plus className="h-4 w-4 mr-2" />
                            Add to Order
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  Current Order
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Customer Info */}
                <div className="space-y-3">
                  <div>
                    <Label htmlFor="customerName">Customer Name *</Label>
                    <Input
                      id="customerName"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Enter customer name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="customerPhone">Phone Number</Label>
                    <Input
                      id="customerPhone"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>

                <Separator />

                {/* Order Items */}
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {orderItems.length === 0 ? (
                    <p className="text-muted-foreground text-center py-4">No items added yet</p>
                  ) : (
                    orderItems.map((item) => (
                      <div key={item.id} className="space-y-2 p-3 bg-muted/50 rounded-lg">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h4 className="font-medium">{item.name}</h4>
                            <p className="text-sm text-muted-foreground">${item.price.toFixed(2)} each</p>
                          </div>
                          <Button variant="ghost" size="sm" onClick={() => removeItem(item.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center">{item.quantity}</span>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                        <Input
                          placeholder="Special instructions..."
                          value={item.notes || ""}
                          onChange={(e) => updateItemNotes(item.id, e.target.value)}
                          className="text-sm"
                        />
                      </div>
                    ))
                  )}
                </div>

                <Separator />

                {/* Order Totals */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${calculateTotal().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax (8%)</span>
                    <span>${calculateTax().toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>${calculateFinalTotal().toFixed(2)}</span>
                  </div>
                </div>

                <Separator />

                {/* Payment Method */}
                <div className="space-y-3">
                  <Label>Payment Method *</Label>
                  <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select payment method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cash">
                        <div className="flex items-center gap-2">
                          <Banknote className="h-4 w-4" />
                          Cash
                        </div>
                      </SelectItem>
                      <SelectItem value="card">
                        <div className="flex items-center gap-2">
                          <CreditCard className="h-4 w-4" />
                          Credit/Debit Card
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Order Notes */}
                <div>
                  <Label htmlFor="orderNotes">Order Notes</Label>
                  <Textarea
                    id="orderNotes"
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    placeholder="Any special instructions for this order..."
                    rows={3}
                  />
                </div>

                {/* Submit Button */}
                <Button onClick={handleSubmitOrder} className="w-full" size="lg" disabled={orderItems.length === 0}>
                  Create Order
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
