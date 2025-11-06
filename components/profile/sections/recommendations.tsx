"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingBag } from "lucide-react"

const recommendations = [
  {
    id: 1,
    name: "Summer Linen Dress",
    reason: "Based on your purchase of cotton dresses",
    price: 89.99,
    image: "/placeholder.svg?height=250&width=200",
  },
  {
    id: 2,
    name: "Wide-Leg Trousers",
    reason: "Trending in your favorite category",
    price: 79.99,
    image: "/placeholder.svg?height=250&width=200",
  },
  {
    id: 3,
    name: "Silk Blouse",
    reason: "Customers also bought this with your last purchase",
    price: 69.99,
    image: "/placeholder.svg?height=250&width=200",
  },
  {
    id: 4,
    name: "Vintage Cardigan",
    reason: "Popular with customers who follow your style",
    price: 84.99,
    image: "/placeholder.svg?height=250&width=200",
  },
]

export function Recommendations() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold" style={{ color: "#540808" }}>
        Recommended For You
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {recommendations.map((item) => (
          <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <CardContent className="p-0">
              <div className="aspect-[3/4] overflow-hidden bg-gray-100">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <p className="text-sm text-gray-600 mb-1">{item.reason}</p>
                <h3 className="font-semibold mb-2">{item.name}</h3>
                <div className="flex items-center justify-between">
                  <p className="text-xl font-bold" style={{ color: "#E08543" }}>
                    ${item.price}
                  </p>
                  <Button size="sm" className="text-white hover:bg-[#895129]" style={{ backgroundColor: "#E08543" }}>
                    <ShoppingBag className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
