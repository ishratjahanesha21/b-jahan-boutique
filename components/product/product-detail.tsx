"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Minus, ShoppingBag } from "lucide-react"
import { ProductCard } from "@/components/shop/product-card"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"
import type { Product } from "@/lib/products"

interface ProductDetailProps {
  product: Product
  relatedProducts?: Product[]
}

export function ProductDetail({ product, relatedProducts = [] }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()
  const { toast } = useToast()

  const colorOptions = useMemo(() => {
    const colorMap: Record<string, string> = {
      white: "#FFFFFF",
      black: "#000000",
      navy: "#000080",
      gray: "#808080",
      cream: "#FFFDD0",
      burgundy: "#800020",
      red: "#FF0000",
      blue: "#0000FF",
      beige: "#F5F5DC",
      olive: "#808000",
      brown: "#8B4513",
      pink: "#FFC0CB",
      green: "#008000",
      khaki: "#F0E68C",
      orange: "#FFA500",
      blush: "#FFB6C1",
      ivory: "#FFFFF0",
      "dark-blue": "#00008B",
      "light-blue": "#ADD8E6",
      "navy-white": "#000080",
      "red-white": "#FF0000",
      "light-blue": "#ADD8E6",
      plaid: "#8B4513",
      camel: "#C19A6B",
      "light-blue": "#ADD8E6",
      "dark-blue": "#00008B",
      floral: "#FF69B4",
      yellow: "#FFFF00",
      rust: "#B7410E",
    }
    return product.colors.map((color) => ({
      name: color,
      hex: colorMap[color.toLowerCase()] || "#CCCCCC",
    }))
  }, [product.colors])

  const handleQuantityChange = (type: "increment" | "decrement") => {
    if (type === "increment") {
      setQuantity((prev) => prev + 1)
    } else if (type === "decrement" && quantity > 1) {
      setQuantity((prev) => prev - 1)
    }
  }

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity,
      image: product.image,
      size: selectedSize,
      color: selectedColor,
    })
    toast({
      title: "Added to cart",
      description: `${quantity} x ${product.name} added to your cart`,
    })
    setQuantity(1)
  }

  return (
    <div className="container mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image Gallery */}
        <div className="flex flex-col gap-4">
          <div className="relative aspect-[3/4] overflow-hidden rounded-lg shadow-lg">
            <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-2" style={{ color: "#540808" }}>
              {product.name}
            </h1>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl font-bold" style={{ color: "#E08543" }}>
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-gray-500 line-through">${product.originalPrice.toFixed(2)}</span>
              )}
            </div>
            <p className="text-gray-600 mb-4">{product.category}</p>
          </div>

          <Separator />

          {/* Size Selection */}
          <div className="space-y-4">
            <Label className="text-lg font-semibold" style={{ color: "#540808" }}>
              Select Size: <span className="font-normal text-gray-600">{selectedSize}</span>
            </Label>
            <RadioGroup value={selectedSize} onValueChange={setSelectedSize} className="flex flex-wrap gap-3">
              {product.sizes.map((size) => (
                <div key={size}>
                  <RadioGroupItem value={size} id={`size-${size}`} className="sr-only" />
                  <Label
                    htmlFor={`size-${size}`}
                    className={`flex items-center justify-center w-12 h-12 rounded-full border-2 cursor-pointer transition-colors
                      ${
                        selectedSize === size
                          ? "border-[#E08543] bg-[#E08543] text-white"
                          : "border-gray-300 hover:border-[#E08543] text-gray-700"
                      }`}
                  >
                    {size}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* Color Selection */}
          <div className="space-y-4">
            <Label className="text-lg font-semibold" style={{ color: "#540808" }}>
              Select Color: <span className="font-normal text-gray-600 capitalize">{selectedColor}</span>
            </Label>
            <RadioGroup value={selectedColor} onValueChange={setSelectedColor} className="flex flex-wrap gap-3">
              {colorOptions.map((color) => (
                <div key={color.name}>
                  <RadioGroupItem value={color.name} id={`color-${color.name}`} className="sr-only" />
                  <Label
                    htmlFor={`color-${color.name}`}
                    className={`flex items-center justify-center w-12 h-12 rounded-full border-2 cursor-pointer transition-colors
                      ${selectedColor === color.name ? "border-[#E08543]" : "border-gray-300 hover:border-[#E08543]"}`}
                    style={{ backgroundColor: color.hex }}
                  >
                    {selectedColor === color.name && <span className="text-white text-2xl">✓</span>}
                    <span className="sr-only">{color.name}</span>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* Quantity and Add to Cart */}
          <div className="flex items-center gap-4">
            <div className="flex items-center border border-gray-300 rounded-md">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleQuantityChange("decrement")}
                className="h-10 w-10 rounded-none hover:bg-gray-100"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-12 text-center text-lg font-medium">{quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleQuantityChange("increment")}
                className="h-10 w-10 rounded-none hover:bg-gray-100"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <Button
              size="lg"
              className="flex-1 text-white hover:bg-[#895129] transition-colors py-3"
              style={{ backgroundColor: "#E08543" }}
              onClick={handleAddToCart}
            >
              <ShoppingBag className="h-5 w-5 mr-2" /> Add to Cart
            </Button>
          </div>

          <Separator />

          {/* Product Description & Details Tabs */}
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-gray-100">
              <TabsTrigger
                value="description"
                className="data-[state=active]:bg-[#E08543] data-[state=active]:text-white"
              >
                Description
              </TabsTrigger>
              <TabsTrigger value="details" className="data-[state=active]:bg-[#E08543] data-[state=active]:text-white">
                Details
              </TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="pt-4 text-gray-700 leading-relaxed">
              <p>{product.description || "No description available for this product."}</p>
            </TabsContent>
            <TabsContent value="details" className="pt-4 text-gray-700">
              <ul className="list-disc list-inside space-y-2">
                {product.details && product.details.length > 0 ? (
                  product.details.map((detail, index) => <li key={index}>{detail}</li>)
                ) : (
                  <li>No additional details available.</li>
                )}
              </ul>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="mt-20">
          <h2 className="text-3xl font-bold text-center mb-10" style={{ color: "#540808" }}>
            You Might Also Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
