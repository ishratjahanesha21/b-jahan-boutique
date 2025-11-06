"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, ShoppingBag } from "lucide-react"
import Link from "next/link"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"

export function ProductCard({ product }) {
  const { addItem } = useCart()
  const { toast } = useToast()

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      size: product.sizes?.[0] || "M",
      color: product.colors?.[0] || "black",
    })
    toast({
      title: "Added to cart",
      description: `${product.name} added to your cart`,
    })
  }

  return (
    <Card className="group cursor-pointer overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300">
      <CardContent className="p-0">
        <Link href={`/product/${product.id}`} className="block relative aspect-[3/4] overflow-hidden">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.isNew && (
              <Badge style={{ backgroundColor: "#E08543" }} className="text-white">
                New
              </Badge>
            )}
            {product.isSale && (
              <Badge style={{ backgroundColor: "#540808" }} className="text-white">
                Sale
              </Badge>
            )}
          </div>

          {/* Action Buttons */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button size="icon" variant="secondary" className="h-8 w-8">
              <Heart className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              style={{ backgroundColor: "#E08543" }}
              className="h-8 w-8 text-white hover:bg-[#895129]"
              onClick={handleQuickAdd}
            >
              <ShoppingBag className="h-4 w-4" />
            </Button>
          </div>
        </Link>

        <div className="p-4">
          <p className="text-sm text-gray-500 mb-1">{product.category}</p>
          <h3 className="font-semibold mb-2 group-hover:text-[#E08543] transition-colors">{product.name}</h3>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold" style={{ color: "#540808" }}>
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
