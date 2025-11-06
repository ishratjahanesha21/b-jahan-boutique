"use client"

import { useCart } from "@/lib/cart-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Plus, Minus, X } from "lucide-react"
import Link from "next/link"

export function CartPageContent() {
  const { items, removeItem, updateQuantity, getCartTotal } = useCart()
  const total = getCartTotal()

  if (items.length === 0) {
    return (
      <div className="container mx-auto max-w-4xl">
        <div className="text-center py-16">
          <h1 className="text-3xl font-bold mb-4" style={{ color: "#540808" }}>
            Your Cart is Empty
          </h1>
          <p className="text-gray-600 mb-8">Looks like you haven't added any items yet.</p>
          <Button asChild size="lg" style={{ backgroundColor: "#E08543" }} className="text-white hover:bg-[#895129]">
            <Link href="/shop">Continue Shopping</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto max-w-6xl">
      <h1 className="text-3xl font-bold mb-8" style={{ color: "#540808" }}>
        Shopping Cart ({items.length})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item, index) => (
            <Card key={`${item.id}-${item.size}-${item.color}-${index}`} className="overflow-hidden">
              <CardContent className="p-4">
                <div className="flex gap-4">
                  {/* Product Image */}
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />

                  {/* Product Details */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1" style={{ color: "#540808" }}>
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      Size: <span className="font-medium">{item.size}</span> | Color:{" "}
                      <span className="font-medium capitalize">{item.color}</span>
                    </p>
                    <p className="text-lg font-bold" style={{ color: "#E08543" }}>
                      ${item.price.toFixed(2)}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex flex-col items-center justify-center gap-3">
                    <div className="flex items-center border border-gray-300 rounded-md">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 rounded-none hover:bg-gray-100"
                        onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 rounded-none hover:bg-gray-100"
                        onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-sm font-semibold" style={{ color: "#540808" }}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  {/* Remove Button */}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-red-500 hover:bg-red-50 hover:text-red-600"
                    onClick={() => removeItem(item.id, item.size, item.color)}
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Order Summary */}
        <div>
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="text-xl font-bold" style={{ color: "#540808" }}>
                Order Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-gray-700">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>$10.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (8%)</span>
                  <span>${(total * 0.08).toFixed(2)}</span>
                </div>
              </div>

              <Separator />

              <div className="flex justify-between items-center text-xl font-bold" style={{ color: "#540808" }}>
                <span>Total</span>
                <span>${(total + 10 + total * 0.08).toFixed(2)}</span>
              </div>

              <Button
                asChild
                size="lg"
                className="w-full text-white hover:bg-[#895129] transition-colors py-3"
                style={{ backgroundColor: "#E08543" }}
              >
                <Link href="/checkout">Proceed to Checkout</Link>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full bg-transparent border-2"
                style={{ borderColor: "#540808", color: "#540808" }}
              >
                <Link href="/shop">Continue Shopping</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
