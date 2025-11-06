"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Plus, Trash2, Check } from "lucide-react"
import Link from "next/link"

interface ProductFormData {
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

const CATEGORIES = ["Tops", "Bottoms", "Dresses", "Outerwear", "Knitwear", "Footwear", "Tops & Blouses"]

export default function ProductsPage() {
  const [formData, setFormData] = useState<ProductFormData>({
    id: Math.floor(Math.random() * 10000),
    name: "",
    price: 0,
    originalPrice: null,
    image: "/placeholder.svg?height=400&width=300",
    category: "Tops",
    isNew: false,
    isSale: false,
    sizes: [],
    colors: [],
    description: "",
    details: [],
  })

  const [newSize, setNewSize] = useState("")
  const [newColor, setNewColor] = useState("")
  const [newDetail, setNewDetail] = useState("")
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleAddSize = () => {
    if (newSize.trim() && !formData.sizes.includes(newSize.trim())) {
      setFormData((prev) => ({
        ...prev,
        sizes: [...prev.sizes, newSize.trim()],
      }))
      setNewSize("")
    }
  }

  const handleRemoveSize = (size: string) => {
    setFormData((prev) => ({
      ...prev,
      sizes: prev.sizes.filter((s) => s !== size),
    }))
  }

  const handleAddColor = () => {
    if (newColor.trim() && !formData.colors.includes(newColor.trim())) {
      setFormData((prev) => ({
        ...prev,
        colors: [...prev.colors, newColor.trim()],
      }))
      setNewColor("")
    }
  }

  const handleRemoveColor = (color: string) => {
    setFormData((prev) => ({
      ...prev,
      colors: prev.colors.filter((c) => c !== color),
    }))
  }

  const handleAddDetail = () => {
    if (newDetail.trim()) {
      setFormData((prev) => ({
        ...prev,
        details: [...prev.details, newDetail.trim()],
      }))
      setNewDetail("")
    }
  }

  const handleRemoveDetail = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      details: prev.details.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate form
    if (!formData.name || !formData.price || formData.sizes.length === 0 || formData.colors.length === 0) {
      alert("Please fill in all required fields")
      return
    }

    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitSuccess(true)
        setTimeout(() => {
          setFormData({
            id: Math.floor(Math.random() * 10000),
            name: "",
            price: 0,
            originalPrice: null,
            image: "/placeholder.svg?height=400&width=300",
            category: "Tops",
            isNew: false,
            isSale: false,
            sizes: [],
            colors: [],
            description: "",
            details: [],
          })
          setSubmitSuccess(false)
        }, 2000)
      } else {
        alert("Failed to add product")
      }
    } catch (error) {
      console.error("Error adding product:", error)
      alert("Error adding product")
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-8">
            <Link href="/admin" className="text-[#E08543] hover:underline text-sm mb-4 inline-block">
              ← Back to Dashboard
            </Link>
            <h1 className="text-3xl font-bold" style={{ color: "#540808" }}>
              Add New Product
            </h1>
            <p className="text-gray-600 mt-2">Fill in the product details below to add a new item to your store</p>
          </div>

          {submitSuccess && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2">
              <Check className="h-5 w-5 text-green-600" />
              <span className="text-green-700">Product added successfully!</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle style={{ color: "#540808" }}>Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-full">
                  <Label htmlFor="name" className="font-semibold">
                    Product Name *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g., Elegant Evening Dress"
                    required
                    className="mt-2 focus:border-[#E08543] focus:ring-[#E08543]"
                  />
                </div>

                <div>
                  <Label htmlFor="price" className="font-semibold">
                    Price *
                  </Label>
                  <Input
                    id="price"
                    name="price"
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="0.00"
                    required
                    className="mt-2 focus:border-[#E08543] focus:ring-[#E08543]"
                  />
                </div>

                <div>
                  <Label htmlFor="originalPrice" className="font-semibold">
                    Original Price (optional)
                  </Label>
                  <Input
                    id="originalPrice"
                    name="originalPrice"
                    type="number"
                    step="0.01"
                    value={formData.originalPrice || ""}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        originalPrice: e.target.value ? Number.parseFloat(e.target.value) : null,
                      }))
                    }
                    placeholder="0.00"
                    className="mt-2 focus:border-[#E08543] focus:ring-[#E08543]"
                  />
                </div>

                <div>
                  <Label htmlFor="category" className="font-semibold">
                    Category *
                  </Label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                    className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:border-[#E08543] focus:ring-[#E08543]"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="image" className="font-semibold">
                    Image URL
                  </Label>
                  <Input
                    id="image"
                    name="image"
                    value={formData.image}
                    onChange={handleInputChange}
                    placeholder="/path/to/image.jpg"
                    className="mt-2 focus:border-[#E08543] focus:ring-[#E08543]"
                  />
                </div>

                <div className="col-span-full">
                  <Label htmlFor="description" className="font-semibold">
                    Description
                  </Label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Product description..."
                    rows={3}
                    className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:border-[#E08543] focus:ring-[#E08543]"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Flags */}
            <Card>
              <CardHeader>
                <CardTitle style={{ color: "#540808" }}>Product Flags</CardTitle>
              </CardHeader>
              <CardContent className="flex gap-8">
                <div className="flex items-center gap-2">
                  <input
                    id="isNew"
                    name="isNew"
                    type="checkbox"
                    checked={formData.isNew}
                    onChange={handleInputChange}
                    className="h-4 w-4"
                  />
                  <Label htmlFor="isNew" className="cursor-pointer">
                    Mark as New
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    id="isSale"
                    name="isSale"
                    type="checkbox"
                    checked={formData.isSale}
                    onChange={handleInputChange}
                    className="h-4 w-4"
                  />
                  <Label htmlFor="isSale" className="cursor-pointer">
                    Mark as Sale
                  </Label>
                </div>
              </CardContent>
            </Card>

            {/* Sizes */}
            <Card>
              <CardHeader>
                <CardTitle style={{ color: "#540808" }}>Sizes *</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    value={newSize}
                    onChange={(e) => setNewSize(e.target.value)}
                    placeholder="e.g., XS, S, M, L, XL or 24, 26, 28"
                    className="focus:border-[#E08543] focus:ring-[#E08543]"
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault()
                        handleAddSize()
                      }
                    }}
                  />
                  <Button type="button" onClick={handleAddSize} className="px-4" style={{ backgroundColor: "#E08543" }}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.sizes.map((size) => (
                    <div
                      key={size}
                      className="flex items-center gap-2 px-3 py-1 rounded-full"
                      style={{ backgroundColor: "#E08543", color: "white" }}
                    >
                      {size}
                      <button type="button" onClick={() => handleRemoveSize(size)} className="ml-1">
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Colors */}
            <Card>
              <CardHeader>
                <CardTitle style={{ color: "#540808" }}>Colors *</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    value={newColor}
                    onChange={(e) => setNewColor(e.target.value)}
                    placeholder="e.g., black, white, navy, red"
                    className="focus:border-[#E08543] focus:ring-[#E08543]"
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault()
                        handleAddColor()
                      }
                    }}
                  />
                  <Button
                    type="button"
                    onClick={handleAddColor}
                    className="px-4"
                    style={{ backgroundColor: "#E08543" }}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.colors.map((color) => (
                    <div
                      key={color}
                      className="flex items-center gap-2 px-3 py-1 rounded-full"
                      style={{ backgroundColor: "#895129", color: "white" }}
                    >
                      {color}
                      <button type="button" onClick={() => handleRemoveColor(color)} className="ml-1">
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Details */}
            <Card>
              <CardHeader>
                <CardTitle style={{ color: "#540808" }}>Product Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    value={newDetail}
                    onChange={(e) => setNewDetail(e.target.value)}
                    placeholder="e.g., Material: 100% Cotton"
                    className="focus:border-[#E08543] focus:ring-[#E08543]"
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault()
                        handleAddDetail()
                      }
                    }}
                  />
                  <Button
                    type="button"
                    onClick={handleAddDetail}
                    className="px-4"
                    style={{ backgroundColor: "#E08543" }}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-2">
                  {formData.details.map((detail, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm">{detail}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveDetail(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Separator />

            {/* Submit Button */}
            <div className="flex gap-4">
              <Button
                type="submit"
                size="lg"
                className="text-white hover:bg-[#895129] transition-colors px-8"
                style={{ backgroundColor: "#E08543" }}
              >
                Add Product
              </Button>
              <Button type="button" variant="outline" size="lg" className="px-8 bg-transparent" asChild>
                <Link href="/admin">Cancel</Link>
              </Button>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  )
}
