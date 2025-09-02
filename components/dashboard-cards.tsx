"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  DollarSign,
  ShoppingCart,
  Clock,
  TrendingUp,
  Coffee,
  Users,
} from "lucide-react";

interface DashboardStats {
  todayRevenue: number;
  todayOrders: number;
  pendingOrders: number;
  averageOrder: number;
  itemsSold: number;
  customersServed: number;
  revenueChange: string;
  ordersChange: string;
}

export function DashboardCards() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        console.log("[v0] Fetching dashboard data...");
        const response = await fetch("/api/dashboard");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log("[v0] Dashboard data received:", data);
        setStats(data.data);
      } catch (error) {
        console.error("[v0] Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="h-4 bg-muted rounded w-24"></div>
              <div className="h-5 w-5 bg-muted rounded"></div>
            </CardHeader>
            <CardContent>
              <div className="h-8 bg-muted rounded w-20 mb-2"></div>
              <div className="h-5 bg-muted rounded w-16"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="col-span-full">
          <CardContent className="flex items-center justify-center py-8">
            <p className="text-muted-foreground">
              Failed to load dashboard data
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const dashboardStats = [
    {
      title: "Today's Revenue",
      value: `$${(stats.todayRevenue ?? 0).toFixed(2)}`,
      change: stats.revenueChange ?? "0%",
      changeType: "positive" as const,
      icon: DollarSign,
    },
    {
      title: "Orders Today",
      value: stats.todayOrders.toString(),
      change: stats.ordersChange,
      changeType: "positive" as const,
      icon: ShoppingCart,
    },
    {
      title: "Pending Orders",
      value: stats.pendingOrders.toString(),
      change: stats.pendingOrders > 5 ? "High volume" : "Normal",
      changeType:
        stats.pendingOrders > 5 ? ("warning" as const) : ("neutral" as const),
      icon: Clock,
    },
    {
      title: "Average Order",
      value: `$${stats.averageOrder.toFixed(2)}`,
      change: "+5.2%",
      changeType: "positive" as const,
      icon: TrendingUp,
    },
    {
      title: "Items Sold",
      value: stats.itemsSold.toString(),
      change: "Today",
      changeType: "neutral" as const,
      icon: Coffee,
    },
    {
      title: "Customers Served",
      value: stats.customersServed.toString(),
      change: "Unique customers",
      changeType: "positive" as const,
      icon: Users,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {dashboardStats.map((stat) => (
        <Card key={stat.title} className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground mb-1">
              {stat.value}
            </div>
            <Badge
              variant={
                stat.changeType === "positive"
                  ? "default"
                  : stat.changeType === "warning"
                  ? "destructive"
                  : "secondary"
              }
              className="text-xs"
            >
              {stat.change}
            </Badge>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
