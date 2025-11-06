"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye } from "lucide-react"

const orders = [
  {
    id: "ORD-2024-001",
    date: "December 15, 2024",
    total: 249.99,
    status: "Delivered",
    items: 3,
    trackingNumber: "TRK123456789",
  },
  {
    id: "ORD-2024-002",
    date: "December 10, 2024",
    total: 189.5,
    status: "Shipped",
    items: 2,
    trackingNumber: "TRK987654321",
  },
  {
    id: "ORD-2024-003",
    date: "December 5, 2024",
    total: 329.99,
    status: "Processing",
    items: 4,
    trackingNumber: "TRK456789123",
  },
  {
    id: "ORD-2024-004",
    date: "November 28, 2024",
    total: 159.99,
    status: "Delivered",
    items: 1,
    trackingNumber: "TRK789123456",
  },
]

export function OrderHistory() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered":
        return { backgroundColor: "#540808", color: "white" }
      case "Shipped":
        return { backgroundColor: "#E08543", color: "white" }
      case "Processing":
        return { backgroundColor: "#895129", color: "white" }
      default:
        return { backgroundColor: "gray", color: "white" }
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold" style={{ color: "#540808" }}>
        Order History
      </h2>

      {orders.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {orders.map((order) => (
            <Card key={order.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <p className="font-semibold text-lg" style={{ color: "#540808" }}>
                        {order.id}
                      </p>
                      <Badge style={getStatusColor(order.status)}>{order.status}</Badge>
                    </div>
                    <p className="text-sm text-gray-600">{order.date}</p>
                    <p className="text-sm text-gray-600">
                      {order.items} item{order.items > 1 ? "s" : ""} • Tracking: {order.trackingNumber}
                    </p>
                  </div>
                  <div className="flex flex-col md:items-end gap-3">
                    <p className="text-2xl font-bold" style={{ color: "#E08543" }}>
                      ${order.total.toFixed(2)}
                    </p>
                    <Button size="sm" className="text-white hover:bg-[#895129]" style={{ backgroundColor: "#E08543" }}>
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-600 mb-4">No orders yet</p>
            <Button className="text-white hover:bg-[#895129]" style={{ backgroundColor: "#E08543" }}>
              Start Shopping
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
