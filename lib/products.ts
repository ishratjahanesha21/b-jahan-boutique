export interface Product {
  id: number
  name: string
  price: number
  originalPrice: number | null
  image: string
  category: string
  isNew: boolean
  isSale: boolean
  sizes: string[]
  colors: string[]
  description?: string
  details?: string[]
}

let productsCache: Product[] | null = null

export async function fetchProducts(): Promise<Product[]> {
  // Return cached data if available
  if (productsCache) {
    return productsCache
  }

  try {
    const response = await fetch("/data/products.json")
    if (!response.ok) {
      throw new Error("Failed to fetch products")
    }
    const data = await response.json()
    productsCache = data.products
    return data.products
  } catch (error) {
    console.error("[v0] Error fetching products:", error)
    return []
  }
}

export function getProductById(products: Product[], id: number): Product | undefined {
  return products.find((product) => product.id === id)
}

export function getProductsByCategory(products: Product[], category: string): Product[] {
  return products.filter((product) => product.category === category)
}

export function getFeaturedProducts(products: Product[], count = 6): Product[] {
  return products.slice(0, count)
}

export function getSaleProducts(products: Product[]): Product[] {
  return products.filter((product) => product.isSale)
}

export function getNewProducts(products: Product[]): Product[] {
  return products.filter((product) => product.isNew)
}
