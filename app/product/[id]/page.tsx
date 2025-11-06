"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductDetail } from "@/components/product/product-detail"
import { fetchProducts, getProductById, getProductsByCategory } from "@/lib/products"
import type { Product } from "@/lib/products"

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<Product | null>(null)
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const products = await fetchProducts()
        const productId = Number.parseInt(params.id, 10)
        const foundProduct = getProductById(products, productId)

        if (foundProduct) {
          setProduct(foundProduct)
          // Get related products from the same category, excluding the current product
          const categoryProducts = getProductsByCategory(products, foundProduct.category)
          const related = categoryProducts.filter((p) => p.id !== productId).slice(0, 4)
          setRelatedProducts(related)
        } else {
          setProduct(null)
          setRelatedProducts([])
        }
      } catch (error) {
        console.error("[v0] Error loading product:", error)
        setProduct(null)
        setRelatedProducts([])
      } finally {
        setIsLoading(false)
      }
    }

    loadProduct()
  }, [params.id])

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-12 px-4">
          <p className="text-xl text-gray-600">Loading product...</p>
        </main>
        <Footer />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-12 px-4">
          <p className="text-xl text-gray-600">Product not found.</p>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 px-4">
        <ProductDetail product={product} relatedProducts={relatedProducts} />
      </main>
      <Footer />
    </div>
  )
}
