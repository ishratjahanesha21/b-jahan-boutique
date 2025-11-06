"use client"

import { useState, useMemo, useCallback, useEffect } from "react"
import { ProductFilters } from "./product-filters"
import { ProductGrid } from "./product-grid"
import { Button } from "@/components/ui/button"
import { ListFilter, LayoutGrid } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { fetchProducts, type Product } from "@/lib/products"

export function ShopPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    categories: [],
    priceRange: [0, 300],
    sizes: [],
    colors: [],
  })
  const [gridCols, setGridCols] = useState(3)
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)

  useEffect(() => {
    const loadProducts = async () => {
      const allProducts = await fetchProducts()
      setProducts(allProducts)
      setLoading(false)
    }

    loadProducts()
  }, [])

  const handleFilterChange = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }))
  }, [])

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        filters.categories.length === 0 || filters.categories.includes(product.category.toLowerCase())
      const matchesPrice = product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
      const matchesSize =
        filters.sizes.length === 0 || product.sizes.some((s) => filters.sizes.includes(s.toLowerCase()))
      const matchesColor =
        filters.colors.length === 0 || product.colors.some((c) => filters.colors.includes(c.toLowerCase()))

      return matchesCategory && matchesPrice && matchesSize && matchesColor
    })
  }, [products, filters])

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Loading products...</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
      {/* Mobile Filter Button */}
      <div className="lg:hidden flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold" style={{ color: "#540808" }}>
          Shop All
        </h1>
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
      <aside className="hidden lg:block p-4 border-r border-gray-200">
        <h2 className="text-2xl font-bold mb-6" style={{ color: "#540808" }}>
          Filters
        </h2>
        <ProductFilters filters={filters} onFilterChange={handleFilterChange} />
      </aside>

      {/* Product Grid */}
      <section className="flex-1">
        <div className="flex justify-between items-center mb-6">
          <h1 className="hidden lg:block text-3xl font-bold" style={{ color: "#540808" }}>
            Shop All
          </h1>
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
  )
}
