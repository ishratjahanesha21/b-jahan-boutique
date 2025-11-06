import { ProductCard } from "./product-card"

export function ProductGrid({ products, gridCols }) {
  const gridClass =
    {
      2: "grid-cols-2",
      3: "grid-cols-2 sm:grid-cols-3",
      4: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
    }[gridCols] || "grid-cols-3" // Default to 3 if invalid

  return (
    <div className={`grid ${gridClass} gap-8`}>
      {products.length > 0 ? (
        products.map((product) => <ProductCard key={product.id} product={product} />)
      ) : (
        <div className="col-span-full text-center py-12 text-gray-600">
          <p className="text-lg">No products found matching your criteria.</p>
          <p className="text-sm">Try adjusting your filters.</p>
        </div>
      )}
    </div>
  )
}
