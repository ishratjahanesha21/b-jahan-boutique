import { promises as fs } from "fs"
import path from "path"

interface Product {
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
  description: string
  details: string[]
}

export async function POST(request: Request) {
  try {
    const newProduct: Product = await request.json()

    // Validate required fields
    if (!newProduct.name || !newProduct.price || newProduct.sizes.length === 0 || newProduct.colors.length === 0) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), { status: 400 })
    }

    // Read the existing products.json file
    const filePath = path.join(process.cwd(), "public/data/products.json")
    const fileContent = await fs.readFile(filePath, "utf-8")
    const data = JSON.parse(fileContent)

    // Add the new product
    data.products.push(newProduct)

    // Write back to the file
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8")

    return new Response(JSON.stringify({ success: true, product: newProduct }), { status: 201 })
  } catch (error) {
    console.error("Error adding product:", error)
    return new Response(JSON.stringify({ error: "Failed to add product" }), { status: 500 })
  }
}
