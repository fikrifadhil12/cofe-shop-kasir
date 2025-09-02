"use client"

import { useEffect, useState } from "react"
import { Topbar } from "@/components/topbar"
import { DashboardCards } from "@/components/dashboard-cards"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, AlertCircle } from "lucide-react"
import Link from "next/link"

interface Order {
  id: number
  invoice_number: string
  customer_name: string
  total_amount: number
  status: string
  created_at: string
  items: Array<{
    product_name: string
    quantity: number
  }>
}

export default function Dashboard() {
  const [recentOrders, setRecentOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRecentOrders = async () => {
      try {
        console.log("[v0] Fetching recent orders...")
        const response = await fetch("/api/orders?limit=5")
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        const data = await response.json()
        console.log("[v0] Recent orders received:", data)
        setRecentOrders(data.orders || [])
      } catch (error) {
        console.error("[v0] Error fetching recent orders:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchRecentOrders()
  }, [])

  const formatTimeAgo = (dateString: string) => {
    const now = new Date()
    const orderTime = new Date(dateString)
    const diffInMinutes = Math.floor((now.getTime() - orderTime.getTime()) / (1000 * 60))

    if (diffInMinutes < 1) return "Just now"
    if (diffInMinutes < 60) return `${diffInMinutes} min ago`
    const diffInHours = Math.floor(diffInMinutes / 60)
    if (diffInHours < 24) return `${diffInHours}h ago`
    return orderTime.toLocaleDateString()
  }

  return (
    <div className="flex flex-col h-full">
      <Topbar />

      <div className="flex-1 p-6 space-y-6">
        {/* Stats Cards */}
        <DashboardCards />

        {/* Recent Orders */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Recent Orders
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {loading ? (
                <div className="space-y-3">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="animate-pulse p-3 bg-muted/50 rounded-lg">
                      <div className="flex justify-between">
                        <div className="space-y-2">
                          <div className="h-4 bg-muted rounded w-20"></div>
                          <div className="h-3 bg-muted rounded w-24"></div>
                          <div className="h-3 bg-muted rounded w-32"></div>
                        </div>
                        <div className="space-y-2">
                          <div className="h-4 bg-muted rounded w-16"></div>
                          <div className="h-3 bg-muted rounded w-12"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : recentOrders.length > 0 ? (
                recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{order.invoice_number}</span>
                        <Badge
                          variant={
                            order.status === "ready"
                              ? "default"
                              : order.status === "preparing"
                                ? "secondary"
                                : order.status === "completed"
                                  ? "outline"
                                  : "destructive"
                          }
                        >
                          {order.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{order.customer_name || "Walk-in Customer"}</p>
                      <p className="text-xs text-muted-foreground">
                        {order.items?.map((item) => `${item.quantity}x ${item.product_name}`).join(", ") || "No items"}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">${order.total_amount.toFixed(2)}</p>
                      <p className="text-xs text-muted-foreground">{formatTimeAgo(order.created_at)}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-muted-foreground py-4">No recent orders</p>
              )}
              <Link href="/orders">
                <Button variant="outline" className="w-full bg-transparent">
                  View All Orders
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/new-order">
                <Button className="w-full justify-start" size="lg">
                  Create New Order
                </Button>
              </Link>
              <Link href="/orders?status=pending">
                <Button variant="outline" className="w-full justify-start bg-transparent" size="lg">
                  View Pending Orders
                </Button>
              </Link>
              <Link href="/reports">
                <Button variant="outline" className="w-full justify-start bg-transparent" size="lg">
                  Print Daily Report
                </Button>
              </Link>
              <Button variant="outline" className="w-full justify-start bg-transparent" size="lg">
                Manage Inventory
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
