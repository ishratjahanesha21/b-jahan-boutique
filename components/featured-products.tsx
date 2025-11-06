"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, ShoppingBag } from "lucide-react"
import Link from "next/link"
import { fetchProducts, type Product } from "@/lib/products"
import { useCart } from "@/lib/cart-context"

export function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const { addItem } = useCart()

  useEffect(() => {
    const loadProducts = async () => {
      const allProducts = await fetchProducts()
      // Get first 6 products as featured
      setProducts(allProducts.slice(0, 6))
      setLoading(false)
    }

    loadProducts()
  }, [])

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#540808" }}>
            Women's Collection Highlights
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our handpicked selection of premium women's fashion pieces
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading products...</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <Card
                  key={product.id}
                  className="group cursor-pointer overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <CardContent className="p-0">
                    <Link href={`/product/${product.id}`} className="block">
                      <div className="relative aspect-[3/4] overflow-hidden">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />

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

                        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <Button size="icon" variant="secondary" className="h-8 w-8">
                            <Heart className="h-4 w-4" />
                          </Button>
                          <Button
                            size="icon"
                            style={{ backgroundColor: "#E08543" }}
                            className="h-8 w-8 text-white hover:bg-[#895129]"
                            onClick={(e) => {
                              e.preventDefault()
                              addItem({
                                id: product.id,
                                name: product.name,
                                price: product.price,
                                size: product.sizes[0],
                                color: product.colors[0],
                                image: product.image,
                                quantity: 1,
                              })
                            }}
                          >
                            <ShoppingBag className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </Link>

                    <div className="p-4">
                      <p className="text-sm text-gray-500 mb-1">{product.category}</p>
                      <h3 className="font-semibold mb-2 group-hover:text-[#E08543] transition-colors">
                        {product.name}
                      </h3>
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
              ))}
            </div>

            <div className="text-center mt-12">
              <Button
                size="lg"
                style={{ backgroundColor: "#895129" }}
                className="text-white hover:bg-[#540808] transition-colors"
                asChild
              >
                <Link href="/shop">Browse All Women's Styles</Link>
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
