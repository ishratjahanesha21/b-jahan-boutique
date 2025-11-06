"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const heroImages = ["/heroimg1.jpg?height=600&width=500", "/heroimg.webp?height=600&width=500"]

export function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="min-h-[600px] flex items-center py-12 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight" style={{ color: "#540808" }}>
                Empower Your
                <span className="block" style={{ color: "#E08543" }}>
                  Femininity
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-lg leading-relaxed">
                Discover our curated collection of sophisticated women's fashion. From casual essentials to elegant
                evening wear, find pieces that celebrate your unique style and confidence.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="text-white hover:bg-[#895129] transition-all duration-300 px-8 py-3"
                style={{ backgroundColor: "#E08543" }}
                asChild
              >
                <Link href="/shop">Shop Women's Collection</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 hover:bg-[#540808] hover:text-white hover:border-[#540808] transition-all duration-300 px-8 py-3 bg-transparent"
                style={{ borderColor: "#540808" }}
                asChild
              >
                <Link href="/new-arrivals">New Arrivals</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold" style={{ color: "#E08543" }}>
                  50K+
                </div>
                <div className="text-sm text-gray-600">Happy Women</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold" style={{ color: "#E08543" }}>
                  1000+
                </div>
                <div className="text-sm text-gray-600">Women's Styles</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold" style={{ color: "#E08543" }}>
                  24/7
                </div>
                <div className="text-sm text-gray-600">Customer Support</div>
              </div>
            </div>
          </div>

          {/* Image Content */}
          <div className="relative">
            <div className="relative h-[500px] lg:h-[600px] overflow-hidden rounded-2xl">
              <div
                className="absolute -top-4 -right-4 w-full h-full rounded-2xl -z-10"
                style={{ backgroundColor: "#E08543", opacity: 0.1 }}
              />

              {heroImages.map((image, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                    index === currentImageIndex ? "opacity-100 scale-100" : "opacity-0 scale-105"
                  }`}
                >
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`Women's fashion model ${index + 1}`}
                    className="w-full h-full object-cover rounded-2xl"
                  />
                  <div
                    className="absolute inset-0 rounded-2xl"
                    style={{
                      background: `linear-gradient(135deg, rgba(84, 8, 8, 0.1) 0%, rgba(224, 133, 67, 0.1) 100%)`,
                    }}
                  />
                </div>
              ))}

              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {heroImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentImageIndex ? "scale-125" : "opacity-50 hover:opacity-75"
                    }`}
                    style={{
                      backgroundColor: index === currentImageIndex ? "#E08543" : "#ffffff",
                    }}
                  />
                ))}
              </div>

              <div className="absolute top-8 right-8 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
                <div className="text-center">
                  <div className="text-lg font-bold" style={{ color: "#540808" }}>
                    UP TO 50%
                  </div>
                  <div className="text-xs text-gray-600">OFF</div>
                </div>
              </div>
            </div>

            <div
              className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full opacity-20"
              style={{ backgroundColor: "#895129" }}
            />
            <div
              className="absolute -top-6 -left-6 w-16 h-16 rounded-full opacity-30"
              style={{ backgroundColor: "#E08543" }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
