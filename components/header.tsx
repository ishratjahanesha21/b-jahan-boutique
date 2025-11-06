"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Search, ShoppingBag, Menu, User, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useCart } from "@/lib/cart-context"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)
  const { getCartCount, isHydrated: cartIsHydrated } = useCart()

  useEffect(() => {
    setIsHydrated(true)
  }, [])

  const cartCount = isHydrated && cartIsHydrated ? getCartCount() : 0

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded-full" style={{ backgroundColor: "#E08543" }} />
          <span className="text-xl font-bold" style={{ color: "#540808" }}>
            B-jahan Boutique
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link href="/shop" className="text-sm font-medium hover:text-[#E08543] transition-colors">
            Shop
          </Link>

          <Link href="/women" className="text-sm font-medium hover:text-[#E08543] transition-colors">
            Women
          </Link>
          <Link href="/accessories" className="text-sm font-medium hover:text-[#E08543] transition-colors">
            Accessories
          </Link>
          <Link href="/sale" className="text-sm font-medium hover:text-[#E08543] transition-colors">
            Sale
          </Link>
        </nav>

        {/* Search Bar */}
        <div className="hidden md:flex items-center space-x-4 flex-1 max-w-sm mx-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input placeholder="Search products..." className="pl-10 border-gray-200 focus:border-[#E08543]" />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" className="hidden md:flex" asChild>
            <Link href="/profile">
              <User className="h-5 w-5" />
              <span className="sr-only">User profile</span>
            </Link>
          </Button>
          <Button variant="ghost" size="icon" className="hidden md:flex">
            <Heart className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="relative" asChild>
            <Link href="/cart">
              <ShoppingBag className="h-5 w-5" />
              {isHydrated && cartIsHydrated && cartCount > 0 && (
                <Badge
                  className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                  style={{ backgroundColor: "#E08543" }}
                >
                  {cartCount}
                </Badge>
              )}
            </Link>
          </Button>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col space-y-4 mt-8">
                <Link href="/shop" className="text-lg font-medium hover:text-[#E08543] transition-colors">
                  Shop
                </Link>
                <Link href="/women" className="text-lg font-medium hover:text-[#E08543] transition-colors">
                  Women
                </Link>
                <Link href="/accessories" className="text-lg font-medium hover:text-[#E08543] transition-colors">
                  Accessories
                </Link>
                <Link href="/sale" className="text-lg font-medium hover:text-[#E08543] transition-colors">
                  Sale
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
