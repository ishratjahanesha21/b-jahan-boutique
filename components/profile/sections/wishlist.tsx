"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingBag, Trash2 } from "lucide-react"

const wishlistItems = [
  {
    id: 1,
    name: "Cashmere Sweater",
    price: 159.99,
    originalPrice: 199.99,
    image: "/placeholder.svg?height=250&width=200",
    inStock: true,
  },
  {
    id: 2,
    name: "Leather Jacket",
    price: 299.99,
    originalPrice: null,
    image: "/placeholder.svg?height=250&width=200",
    inStock: false,
  },
  {
    id: 3,
    name: "Maxi Skirt",
    price: 79.99,
    originalPrice: 99.99,
    image: "/placeholder.svg?height=250&width=200",
    inStock: true,
  },
  {
    id: 4,
    name: "White Sneakers",
    price: 89.99,
    originalPrice: null,
    image: "/placeholder.svg?height=250&width=200",
    inStock: true,
  },
]

export function Wishlist() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold" style={{ color: "#540808" }}>
        My Wishlist
      </h2>

      {wishlistItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistItems.map((item) => (
            <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow relative">
              {!item.inStock && (
                <div className="absolute top-0 right-0 left-0 bottom-0 bg-black/50 flex items-center justify-center z-10">
                  <p className="text-white font-semibold">Out of Stock</p>
                </div>
              )}
              <CardContent className="p-0">
                <div className="aspect-[3/4] overflow-hidden bg-gray-100">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold mb-2">{item.name}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <p className="text-lg font-bold" style={{ color: "#E08543" }}>
                      ${item.price}
                    </p>
                    {item.originalPrice && <p className="text-sm text-gray-500 line-through">${item.originalPrice}</p>}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="flex-1 text-white hover:bg-[#895129]"
                      style={{ backgroundColor: "#E08543" }}
                      disabled={!item.inStock}
                    >
                      <ShoppingBag className="h-4 w-4 mr-1" />
                      Add
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700 bg-transparent">
                      <Trash2 className="h-4 w-4" />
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
            <p className="text-gray-600 mb-4">Your wishlist is empty</p>
            <Button className="text-white hover:bg-[#895129]" style={{ backgroundColor: "#E08543" }}>
              Continue Shopping
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
