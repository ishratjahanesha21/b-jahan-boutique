"use client"

import { useState } from "react"
import { User, MapPin, ShoppingBag, Gift, Heart, RotateCcw, Sparkles } from "lucide-react"
import { AccountInformation } from "./sections/account-information"
import { AddressBook } from "./sections/address-book"
import { OrderHistory } from "./sections/order-history"
import { Rewards } from "./sections/rewards"
import { Recommendations } from "./sections/recommendations"
import { Wishlist } from "./sections/wishlist"
import { Returns } from "./sections/returns"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function ProfileContent() {
  const [activeTab, setActiveTab] = useState("account")

  const menuItems = [
    { id: "account", label: "Account Information", icon: User },
    { id: "address", label: "Address Book", icon: MapPin },
    { id: "orders", label: "Order History", icon: ShoppingBag },
    { id: "rewards", label: "Rewards", icon: Gift },
    { id: "recommendations", label: "Recommendations", icon: Sparkles },
    { id: "wishlist", label: "Wishlist", icon: Heart },
    { id: "returns", label: "Returns", icon: RotateCcw },
  ]

  const renderContent = () => {
    switch (activeTab) {
      case "account":
        return <AccountInformation />
      case "address":
        return <AddressBook />
      case "orders":
        return <OrderHistory />
      case "rewards":
        return <Rewards />
      case "recommendations":
        return <Recommendations />
      case "wishlist":
        return <Wishlist />
      case "returns":
        return <Returns />
      default:
        return <AccountInformation />
    }
  }

  const activeLabel = menuItems.find((item) => item.id === activeTab)?.label || "Account Information"
  const ActiveIcon = menuItems.find((item) => item.id === activeTab)?.icon || User

  return (
    <div className="container mx-auto max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold" style={{ color: "#540808" }}>
          My Account
        </h1>
        <p className="text-gray-600 mt-2">Manage your profile, orders, and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:hidden mb-4">
          <Select value={activeTab} onValueChange={setActiveTab}>
            <SelectTrigger
              className="w-full h-12 bg-white border border-gray-300 rounded-lg"
              style={{ borderColor: "#E08543" }}
            >
              <SelectValue placeholder="Select a section" />
            </SelectTrigger>
            <SelectContent>
              {menuItems.map((item) => (
                <SelectItem key={item.id} value={item.id} className="cursor-pointer">
                  <div className="flex items-center gap-2">
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Vertical Sidebar Navigation - Desktop Only */}
        <aside className="hidden lg:block lg:col-span-1">
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
            <nav className="flex flex-col">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-3 px-4 py-4 text-left transition-all duration-200 border-l-4 ${
                    activeTab === item.id ? "border-l-[#E08543] bg-orange-50" : "border-l-transparent hover:bg-gray-50"
                  }`}
                >
                  <item.icon
                    className={`h-5 w-5 flex-shrink-0 ${activeTab === item.id ? "text-[#E08543]" : "text-gray-500"}`}
                  />
                  <span className={`font-medium text-sm ${activeTab === item.id ? "text-[#540808]" : "text-gray-700"}`}>
                    {item.label}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="lg:col-span-3">
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 md:p-8">{renderContent()}</div>
        </div>
      </div>
    </div>
  )
}
