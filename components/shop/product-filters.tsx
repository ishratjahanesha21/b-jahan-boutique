"use client"

import { useCallback } from "react"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const categories = ["Tops", "Bottoms", "Outerwear", "Knitwear", "Footwear"]
const sizes = ["XS", "S", "M", "L", "XL", "28", "30", "32", "34", "36", "6", "7", "8", "9", "10"] // Combined for simplicity
const colors = ["white", "black", "gray", "beige", "navy", "olive", "blue", "cream", "red", "green", "khaki", "orange"]

export function ProductFilters({ filters, onFilterChange }) {
  const handleCategoryChange = useCallback(
    (category) => {
      const newCategories = filters.categories.includes(category)
        ? filters.categories.filter((c) => c !== category)
        : [...filters.categories, category]
      onFilterChange({ categories: newCategories })
    },
    [filters.categories, onFilterChange],
  )

  const handlePriceChange = useCallback(
    (value) => {
      onFilterChange({ priceRange: value })
    },
    [onFilterChange],
  )

  const handleSizeChange = useCallback(
    (size) => {
      const newSizes = filters.sizes.includes(size) ? filters.sizes.filter((s) => s !== size) : [...filters.sizes, size]
      onFilterChange({ sizes: newSizes })
    },
    [filters.sizes, onFilterChange],
  )

  const handleColorChange = useCallback(
    (color) => {
      const newColors = filters.colors.includes(color)
        ? filters.colors.filter((c) => c !== color)
        : [...filters.colors, color]
      onFilterChange({ colors: newColors })
    },
    [filters.colors, onFilterChange],
  )

  return (
    <div className="space-y-6">
      <Accordion type="multiple" defaultValue={["category", "price", "size", "color"]} className="w-full">
        {/* Category Filter */}
        <AccordionItem value="category">
          <AccordionTrigger className="text-base font-semibold hover:no-underline" style={{ color: "#540808" }}>
            Category
          </AccordionTrigger>
          <AccordionContent className="pt-4 space-y-3">
            {categories.map((category) => (
              <div key={category} className="flex items-center space-x-2">
                <Checkbox
                  id={`category-${category}`}
                  checked={filters.categories.includes(category.toLowerCase())}
                  onCheckedChange={() => handleCategoryChange(category.toLowerCase())}
                  className="border-gray-300 data-[state=checked]:bg-[#E08543] data-[state=checked]:border-[#E08543]"
                />
                <Label htmlFor={`category-${category}`} className="text-sm font-normal cursor-pointer">
                  {category}
                </Label>
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>

        {/* Price Range Filter */}
        <AccordionItem value="price">
          <AccordionTrigger className="text-base font-semibold hover:no-underline" style={{ color: "#540808" }}>
            Price Range
          </AccordionTrigger>
          <AccordionContent className="pt-4 space-y-4">
            <Slider
              min={0}
              max={300}
              step={10}
              value={filters.priceRange}
              onValueChange={handlePriceChange}
              className="w-full [&>span:first-child]:bg-[#E08543]"
              range="true"
            />
            <div className="flex justify-between text-sm text-gray-600">
              <span>${filters.priceRange[0]}</span>
              <span>${filters.priceRange[1]}</span>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Size Filter */}
        <AccordionItem value="size">
          <AccordionTrigger className="text-base font-semibold hover:no-underline" style={{ color: "#540808" }}>
            Size
          </AccordionTrigger>
          <AccordionContent className="pt-4 grid grid-cols-3 gap-2">
            {sizes.map((size) => (
              <div key={size} className="flex items-center space-x-2">
                <Checkbox
                  id={`size-${size}`}
                  checked={filters.sizes.includes(size.toLowerCase())}
                  onCheckedChange={() => handleSizeChange(size.toLowerCase())}
                  className="border-gray-300 data-[state=checked]:bg-[#E08543] data-[state=checked]:border-[#E08543]"
                />
                <Label htmlFor={`size-${size}`} className="text-sm font-normal cursor-pointer">
                  {size}
                </Label>
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>

        {/* Color Filter */}
        <AccordionItem value="color">
          <AccordionTrigger className="text-base font-semibold hover:no-underline" style={{ color: "#540808" }}>
            Color
          </AccordionTrigger>
          <AccordionContent className="pt-4 grid grid-cols-4 gap-2">
            {colors.map((color) => (
              <div key={color} className="flex flex-col items-center space-y-1">
                <button
                  type="button"
                  className={`w-8 h-8 rounded-full border-2 ${
                    filters.colors.includes(color.toLowerCase()) ? "border-[#E08543]" : "border-gray-200"
                  } focus:outline-none focus:ring-2 focus:ring-[#E08543] focus:ring-offset-2`}
                  style={{ backgroundColor: color }}
                  onClick={() => handleColorChange(color.toLowerCase())}
                  aria-label={`Select color ${color}`}
                />
                <span className="text-xs capitalize text-gray-600">{color}</span>
              </div>
            ))}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
