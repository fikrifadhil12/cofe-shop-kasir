"use client"

import { useState } from "react"
import { Topbar } from "@/components/topbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Download, TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, Coffee } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts"

// Mock data for reports
const dailySalesData = [
  { date: "Mon", revenue: 1247, orders: 47, customers: 42 },
  { date: "Tue", revenue: 1356, orders: 52, customers: 48 },
  { date: "Wed", revenue: 1189, orders: 43, customers: 39 },
  { date: "Thu", revenue: 1423, orders: 58, customers: 51 },
  { date: "Fri", revenue: 1678, orders: 67, customers: 59 },
  { date: "Sat", revenue: 1892, orders: 74, customers: 68 },
  { date: "Sun", revenue: 1534, orders: 61, customers: 55 },
]

const topItemsData = [
  { name: "Latte", sold: 156, revenue: 858, percentage: 23 },
  { name: "Americano", sold: 134, revenue: 469, percentage: 20 },
  { name: "Cappuccino", sold: 98, revenue: 465.5, percentage: 15 },
  { name: "Mocha", sold: 87, revenue: 456.75, percentage: 13 },
  { name: "Espresso", sold: 76, revenue: 190, percentage: 11 },
  { name: "Croissant", sold: 65, revenue: 227.5, percentage: 10 },
  { name: "Muffin", sold: 43, revenue: 139.75, percentage: 8 },
]

const hourlyData = [
  { hour: "6 AM", orders: 3, revenue: 45 },
  { hour: "7 AM", orders: 12, revenue: 156 },
  { hour: "8 AM", orders: 28, revenue: 378 },
  { hour: "9 AM", orders: 35, revenue: 467 },
  { hour: "10 AM", orders: 31, revenue: 423 },
  { hour: "11 AM", orders: 24, revenue: 334 },
  { hour: "12 PM", orders: 42, revenue: 589 },
  { hour: "1 PM", orders: 38, revenue: 512 },
  { hour: "2 PM", orders: 29, revenue: 398 },
  { hour: "3 PM", orders: 33, revenue: 445 },
  { hour: "4 PM", orders: 27, revenue: 367 },
  { hour: "5 PM", orders: 19, revenue: 256 },
]

const paymentMethodData = [
  { name: "Card", value: 68, color: "#8B5A3C" },
  { name: "Cash", value: 32, color: "#D4A574" },
]

const COLORS = ["#8B5A3C", "#D4A574", "#F5E6D3", "#A0522D"]

export default function ReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("today")
  const [selectedDate, setSelectedDate] = useState<Date>()

  const summaryStats = [
    {
      title: "Total Revenue",
      value: "$8,319",
      change: "+12.5%",
      changeType: "positive" as const,
      icon: DollarSign,
      period: "This Week",
    },
    {
      title: "Total Orders",
      value: "402",
      change: "+8.3%",
      changeType: "positive" as const,
      icon: ShoppingCart,
      period: "This Week",
    },
    {
      title: "Customers Served",
      value: "362",
      change: "+15.2%",
      changeType: "positive" as const,
      icon: Users,
      period: "This Week",
    },
    {
      title: "Avg Order Value",
      value: "$20.69",
      change: "-2.1%",
      changeType: "negative" as const,
      icon: Coffee,
      period: "This Week",
    },
  ]

  return (
    <div className="flex flex-col h-full">
      <Topbar />

      <div className="flex-1 p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>
          <div className="flex items-center gap-4">
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "justify-start text-left font-normal bg-transparent",
                    !selectedDate && "text-muted-foreground",
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} initialFocus />
              </PopoverContent>
            </Popover>
            <Button>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {summaryStats.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <stat.icon className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={stat.changeType === "positive" ? "default" : "destructive"}
                    className="flex items-center gap-1"
                  >
                    {stat.changeType === "positive" ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    {stat.change}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{stat.period}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <Tabs defaultValue="sales" className="space-y-4">
          <TabsList>
            <TabsTrigger value="sales">Sales Overview</TabsTrigger>
            <TabsTrigger value="products">Product Performance</TabsTrigger>
            <TabsTrigger value="hourly">Hourly Breakdown</TabsTrigger>
            <TabsTrigger value="payments">Payment Methods</TabsTrigger>
          </TabsList>

          <TabsContent value="sales" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Daily Revenue</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={dailySalesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`$${value}`, "Revenue"]} />
                      <Bar dataKey="revenue" fill="#8B5A3C" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Daily Orders</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={dailySalesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="orders" stroke="#D4A574" strokeWidth={3} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="products" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Top Selling Items</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topItemsData.map((item, index) => (
                      <div key={item.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-muted-foreground">{item.sold} sold</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">${item.revenue.toFixed(2)}</p>
                          <p className="text-sm text-muted-foreground">{item.percentage}%</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Product Revenue Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={topItemsData.slice(0, 4)}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="revenue"
                        label={({ name, percentage }) => `${name} ${percentage}%`}
                      >
                        {topItemsData.slice(0, 4).map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`$${value}`, "Revenue"]} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="hourly" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Hourly Sales Pattern</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={hourlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Bar yAxisId="left" dataKey="orders" fill="#8B5A3C" name="Orders" />
                    <Bar yAxisId="right" dataKey="revenue" fill="#D4A574" name="Revenue ($)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payments" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Payment Method Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={paymentMethodData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, value }) => `${name} ${value}%`}
                      >
                        {paymentMethodData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`${value}%`, "Percentage"]} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Payment Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {paymentMethodData.map((method) => (
                    <div key={method.name} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full" style={{ backgroundColor: method.color }} />
                        <span className="font-medium">{method.name}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{method.value}%</p>
                        <p className="text-sm text-muted-foreground">${((method.value / 100) * 8319).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
