"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Edit2, Trash2 } from "lucide-react"

const defaultAddresses = [
  {
    id: 1,
    type: "Home",
    name: "Sarah Johnson",
    address: "123 Fashion Street",
    city: "New York",
    state: "NY",
    zip: "10001",
    phone: "+1 (555) 123-4567",
    isDefault: true,
  },
  {
    id: 2,
    type: "Work",
    name: "Sarah Johnson",
    address: "456 Business Ave",
    city: "Brooklyn",
    state: "NY",
    zip: "11201",
    phone: "+1 (555) 987-6543",
    isDefault: false,
  },
]

export function AddressBook() {
  const [addresses, setAddresses] = useState(defaultAddresses)
  const [isAddingNew, setIsAddingNew] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold" style={{ color: "#540808" }}>
          Saved Addresses
        </h2>
        <Button
          onClick={() => setIsAddingNew(!isAddingNew)}
          className="text-white hover:bg-[#895129]"
          style={{ backgroundColor: "#E08543" }}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Address
        </Button>
      </div>

      {isAddingNew && (
        <Card className="border-2" style={{ borderColor: "#E08543" }}>
          <CardHeader>
            <CardTitle className="text-lg">Add New Address</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input placeholder="Enter your full name" className="focus:border-[#E08543] focus:ring-[#E08543]" />
              </div>
              <div className="space-y-2">
                <Label>Address Type</Label>
                <Input placeholder="Home, Work, etc." className="focus:border-[#E08543] focus:ring-[#E08543]" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Street Address</Label>
              <Input placeholder="Enter street address" className="focus:border-[#E08543] focus:ring-[#E08543]" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>City</Label>
                <Input placeholder="City" className="focus:border-[#E08543] focus:ring-[#E08543]" />
              </div>
              <div className="space-y-2">
                <Label>State</Label>
                <Input placeholder="State" className="focus:border-[#E08543] focus:ring-[#E08543]" />
              </div>
              <div className="space-y-2">
                <Label>ZIP Code</Label>
                <Input placeholder="ZIP" className="focus:border-[#E08543] focus:ring-[#E08543]" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Phone Number</Label>
              <Input type="tel" placeholder="Phone number" className="focus:border-[#E08543] focus:ring-[#E08543]" />
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={() => setIsAddingNew(false)}>
                Cancel
              </Button>
              <Button
                className="text-white hover:bg-[#895129]"
                style={{ backgroundColor: "#E08543" }}
                onClick={() => setIsAddingNew(false)}
              >
                Save Address
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {addresses.map((address) => (
          <Card key={address.id} className="relative">
            {address.isDefault && (
              <div
                className="absolute top-4 right-4 px-3 py-1 text-xs font-semibold text-white rounded-full"
                style={{ backgroundColor: "#E08543" }}
              >
                Default
              </div>
            )}
            <CardContent className="pt-6">
              <div className="space-y-3">
                <div>
                  <p className="font-semibold text-lg" style={{ color: "#540808" }}>
                    {address.type}
                  </p>
                  <p className="text-gray-600">{address.name}</p>
                </div>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>{address.address}</p>
                  <p>
                    {address.city}, {address.state} {address.zip}
                  </p>
                  <p>{address.phone}</p>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                    <Edit2 className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 text-red-600 hover:text-red-700 bg-transparent">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
