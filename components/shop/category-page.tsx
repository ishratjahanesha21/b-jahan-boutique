"use client"

import { useState, useMemo, useCallback } from "react"
import { ProductFilters } from "./product-filters"
import { ProductGrid } from "./product-grid"
import { Button } from "@/components/ui/button"
import { ListFilter, LayoutGrid } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet"

// Dummy Product Data by Category
const PRODUCTS_BY_CATEGORY = {
  dresses: [
    {
      id: 101,
      name: "Casual Midi Dress",
      price: 89,
      originalPrice: null,
      image: "/placeholder.svg?height=400&width=300",
      category: "Dresses",
      isNew: true,
      isSale: false,
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: ["navy", "white", "black"],
    },
    {
      id: 102,
      name: "Elegant Evening Dress",
      price: 180,
      originalPrice: 220,
      image: "/placeholder.svg?height=400&width=300",
      category: "Dresses",
      isNew: false,
      isSale: true,
      sizes: ["XS", "S", "M", "L"],
      colors: ["burgundy", "black"],
    },
    {
      id: 103,
      name: "Summer Sundress",
      price: 65,
      originalPrice: null,
      image: "/placeholder.svg?height=400&width=300",
      category: "Dresses",
      isNew: true,
      isSale: false,
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: ["floral", "yellow", "pink"],
    },
    {
      id: 104,
      name: "Business Sheath Dress",
      price: 120,
      originalPrice: null,
      image: "/placeholder.svg?height=400&width=300",
      category: "Dresses",
      isNew: false,
      isSale: false,
      sizes: ["XS", "S", "M", "L"],
      colors: ["black", "gray"],
    },
    {
      id: 105,
      name: "Maxi Bohemian Dress",
      price: 95,
      originalPrice: null,
      image: "/placeholder.svg?height=400&width=300",
      category: "Dresses",
      isNew: false,
      isSale: false,
      sizes: ["S", "M", "L", "XL"],
      colors: ["cream", "rust"],
    },
    {
      id: 106,
      name: "Wrap Dress",
      price: 110,
      originalPrice: 145,
      image: "/placeholder.svg?height=400&width=300",
      category: "Dresses",
      isNew: false,
      isSale: true,
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: ["red", "blue", "black"],
    },
  ],
  tops: [
    {
      id: 201,
      name: "Classic White T-Shirt",
      price: 35,
      originalPrice: null,
      image: "/placeholder.svg?height=400&width=300",
      category: "Tops & Blouses",
      isNew: true,
      isSale: false,
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: ["white", "black", "gray"],
    },
    {
      id: 202,
      name: "Silk Blouse",
      price: 95,
      originalPrice: null,
      image: "/placeholder.svg?height=400&width=300",
      category: "Tops & Blouses",
      isNew: false,
      isSale: false,
      sizes: ["XS", "S", "M", "L"],
      colors: ["ivory", "blush", "navy"],
    },
    {
      id: 203,
      name: "Striped Crop Top",
      price: 45,
      originalPrice: null,
      image: "/placeholder.svg?height=400&width=300",
      category: "Tops & Blouses",
      isNew: true,
      isSale: false,
      sizes: ["XS", "S", "M", "L"],
      colors: ["navy-white", "red-white"],
    },
    {
      id: 204,
      name: "Oversized Linen Shirt",
      price: 75,
      originalPrice: null,
      image: "/placeholder.svg?height=400&width=300",
      category: "Tops & Blouses",
      isNew: false,
      isSale: false,
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: ["white", "beige", "light-blue"],
    },
    {
      id: 205,
      name: "Fitted Turtleneck",
      price: 55,
      originalPrice: null,
      image: "/placeholder.svg?height=400&width=300",
      category: "Tops & Blouses",
      isNew: false,
      isSale: false,
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: ["black", "cream", "burgundy"],
    },
    {
      id: 206,
      name: "Camisole Tank",
      price: 35,
      originalPrice: 50,
      image: "/placeholder.svg?height=400&width=300",
      category: "Tops & Blouses",
      isNew: false,
      isSale: true,
      sizes: ["XS", "S", "M", "L"],
      colors: ["white", "black", "nude"],
    },
  ],
  bottoms: [
    {
      id: 301,
      name: "Premium Slim Fit Jeans",
      price: 75,
      originalPrice: null,
      image: "/placeholder.svg?height=400&width=300",
      category: "Bottoms",
      isNew: false,
      isSale: false,
      sizes: ["24", "26", "28", "30", "32"],
      colors: ["dark-blue", "light-blue", "black"],
    },
    {
      id: 302,
      name: "High-Waisted Trousers",
      price: 95,
      originalPrice: null,
      image: "/placeholder.svg?height=400&width=300",
      category: "Bottoms",
      isNew: true,
      isSale: false,
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: ["black", "gray", "cream"],
    },
    {
      id: 303,
      name: "Pleated Skirt",
      price: 65,
      originalPrice: null,
      image: "/placeholder.svg?height=400&width=300",
      category: "Bottoms",
      isNew: false,
      isSale: false,
      sizes: ["XS", "S", "M", "L"],
      colors: ["navy", "plaid", "black"],
    },
    {
      id: 304,
      name: "Leather Leggings",
      price: 85,
      originalPrice: 120,
      image: "/placeholder.svg?height=400&width=300",
      category: "Bottoms",
      isNew: false,
      isSale: true,
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: ["black"],
    },
    {
      id: 305,
      name: "Wide Leg Trousers",
      price: 105,
      originalPrice: null,
      image: "/placeholder.svg?height=400&width=300",
      category: "Bottoms",
      isNew: true,
      isSale: false,
      sizes: ["XS", "S", "M", "L", "XL"],
      colors: ["camel", "gray", "black"],
    },
    {
      id: 306,
      name: "Denim Mini Skirt",
      price: 55,
      originalPrice: null,
      image: "/placeholder.svg?height=400&width=300",
      category: "Bottoms",
      isNew: false,
      isSale: false,
      sizes: ["XS", "S", "M", "L"],
      colors: ["light-blue", "dark-blue", "black"],
    },
  ],
}

interface CategoryPageProps {
  category: {
    name: string
    title: string
    description: string
    hero_image: string
  }
  categoryType: "dresses" | "tops" | "bottoms"
}

export function CategoryPage({ category, categoryType }: CategoryPageProps) {
  const [filters, setFilters] = useState({
    categories: [],
    priceRange: [0, 300],
    sizes: [],
    colors: [],
  })
  const [gridCols, setGridCols] = useState(3)
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)

  const handleFilterChange = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }))
  }, [])

  const products = PRODUCTS_BY_CATEGORY[categoryType] || []

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesPrice = product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
      const matchesSize =
        filters.sizes.length === 0 || product.sizes.some((s) => filters.sizes.includes(s.toLowerCase()))
      const matchesColor =
        filters.colors.length === 0 || product.colors.some((c) => filters.colors.includes(c.toLowerCase()))

      return matchesPrice && matchesSize && matchesColor
    })
  }, [products, filters])

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[300px] overflow-hidden">
        <img
          src={category.hero_image || "/placeholder.svg"}
          alt={category.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 flex items-center">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{category.title}</h1>
            <p className="text-lg text-white/90 max-w-2xl">{category.description}</p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-12 px-4">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
          {/* Mobile Filter Button */}
          <div className="lg:hidden flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold" style={{ color: "#540808" }}>
              {category.name}
            </h2>
            <Sheet open={isMobileFilterOpen} onOpenChange={setIsMobileFilterOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                  <ListFilter className="h-4 w-4" /> Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[280px] sm:w-[320px] p-4">
                <SheetHeader className="mb-6">
                  <SheetTitle className="text-xl font-bold" style={{ color: "#540808" }}>
                    Filters
                  </SheetTitle>
                </SheetHeader>
                <ProductFilters filters={filters} onFilterChange={handleFilterChange} />
              </SheetContent>
            </Sheet>
          </div>

          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block p-4 border-r border-gray-200 h-fit sticky top-20">
            <h2 className="text-xl font-bold mb-6" style={{ color: "#540808" }}>
              Filters
            </h2>
            <ProductFilters filters={filters} onFilterChange={handleFilterChange} />
          </aside>

          {/* Product Grid */}
          <section className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="hidden lg:block text-2xl font-bold" style={{ color: "#540808" }}>
                  {category.name}
                </h2>
                <p className="text-sm text-gray-600 mt-1">{filteredProducts.length} products available</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 hidden sm:block">View:</span>
                <Button
                  variant={gridCols === 2 ? "secondary" : "ghost"}
                  size="icon"
                  onClick={() => setGridCols(2)}
                  className={gridCols === 2 ? "bg-[#E08543] text-white hover:bg-[#895129]" : "hover:bg-gray-100"}
                >
                  <LayoutGrid className="h-5 w-5" />
                  <span className="sr-only">2 Columns</span>
                </Button>
                <Button
                  variant={gridCols === 3 ? "secondary" : "ghost"}
                  size="icon"
                  onClick={() => setGridCols(3)}
                  className={gridCols === 3 ? "bg-[#E08543] text-white hover:bg-[#895129]" : "hover:bg-gray-100"}
                >
                  <LayoutGrid className="h-5 w-5" />
                  <span className="sr-only">3 Columns</span>
                </Button>
                <Button
                  variant={gridCols === 4 ? "secondary" : "ghost"}
                  size="icon"
                  onClick={() => setGridCols(4)}
                  className={gridCols === 4 ? "bg-[#E08543] text-white hover:bg-[#895129]" : "hover:bg-gray-100"}
                >
                  <LayoutGrid className="h-5 w-5" />
                  <span className="sr-only">4 Columns</span>
                </Button>
              </div>
            </div>
            <ProductGrid products={filteredProducts} gridCols={gridCols} />
          </section>
        </div>
      </section>
    </div>
  )
}
