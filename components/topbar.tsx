"use client"

import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bell, Settings, User } from "lucide-react"

const pageNames: Record<string, string> = {
  "/": "Dashboard",
  "/orders": "Order Management",
  "/new-order": "New Order",
  "/history": "Order History",
  "/reports": "Reports",
  "/receipts": "Receipts",
}

export function Topbar() {
  const pathname = usePathname()
  const pageName = pageNames[pathname] || "Dashboard"

  return (
    <header className="flex items-center justify-between p-4 bg-card border-b border-border">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-bold text-foreground">{pageName}</h1>
        <Badge variant="secondary" className="bg-green-100 text-green-800">
          Online
        </Badge>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" className="relative">
          <Bell className="h-5 w-5" />
          <Badge
            variant="destructive"
            className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
          >
            3
          </Badge>
        </Button>
        <Button variant="ghost" size="sm">
          <Settings className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="sm">
          <User className="h-5 w-5" />
        </Button>
      </div>
    </header>
  )
}
