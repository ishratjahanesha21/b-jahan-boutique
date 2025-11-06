"use client"

import type React from "react"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"
import { CreditCard, ShoppingCartIcon as Paypal, Truck } from "lucide-react"

export function CheckoutForm({ cartItems, onPaymentConfirmed }) {
  const [shippingAddress, setShippingAddress] = useState({
    fullName: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    zip: "",
    phone: "",
  })
  const [paymentMethod, setPaymentMethod] = useState("credit-card")
  const [creditCardDetails, setCreditCardDetails] = useState({
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
  })
  const [saveCard, setSaveCard] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const subtotal = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }, [cartItems])

  const shippingCost = 10.0 // Example fixed shipping cost
  const taxRate = 0.08 // Example tax rate
  const taxAmount = subtotal * taxRate
  const total = subtotal + shippingCost + taxAmount

  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setShippingAddress((prev) => ({ ...prev, [name]: value }))
  }

  const handleCreditCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setCreditCardDetails((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Generate a dummy order ID
    const orderId = `LUXE-${Math.random().toString(36).substring(2, 11).toUpperCase()}`

    console.log("Order placed:", {
      shippingAddress,
      paymentMethod,
      creditCardDetails: paymentMethod === "credit-card" ? creditCardDetails : "N/A",
      saveCard,
      cartItems,
      total,
      orderId,
    })

    setIsLoading(false)
    onPaymentConfirmed(orderId, total)
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left Column: Shipping & Payment */}
      <div className="lg:col-span-2 space-y-8">
        {/* Shipping Address */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-bold" style={{ color: "#540808" }}>
              Shipping Address
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="col-span-full">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                name="fullName"
                value={shippingAddress.fullName}
                onChange={handleShippingChange}
                required
                className="focus:border-[#E08543] focus:ring-[#E08543]"
              />
            </div>
            <div className="col-span-full">
              <Label htmlFor="address1">Address Line 1</Label>
              <Input
                id="address1"
                name="address1"
                value={shippingAddress.address1}
                onChange={handleShippingChange}
                required
                className="focus:border-[#E08543] focus:ring-[#E08543]"
              />
            </div>
            <div className="col-span-full">
              <Label htmlFor="address2">Address Line 2 (Optional)</Label>
              <Input
                id="address2"
                name="address2"
                value={shippingAddress.address2}
                onChange={handleShippingChange}
                className="focus:border-[#E08543] focus:ring-[#E08543]"
              />
            </div>
            <div>
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                name="city"
                value={shippingAddress.city}
                onChange={handleShippingChange}
                required
                className="focus:border-[#E08543] focus:ring-[#E08543]"
              />
            </div>
            <div>
              <Label htmlFor="state">State / Province</Label>
              <Input
                id="state"
                name="state"
                value={shippingAddress.state}
                onChange={handleShippingChange}
                required
                className="focus:border-[#E08543] focus:ring-[#E08543]"
              />
            </div>
            <div>
              <Label htmlFor="zip">Zip / Postal Code</Label>
              <Input
                id="zip"
                name="zip"
                value={shippingAddress.zip}
                onChange={handleShippingChange}
                required
                className="focus:border-[#E08543] focus:ring-[#E08543]"
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                value={shippingAddress.phone}
                onChange={handleShippingChange}
                required
                className="focus:border-[#E08543] focus:ring-[#E08543]"
              />
            </div>
          </CardContent>
        </Card>

        {/* Payment Method */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-bold" style={{ color: "#540808" }}>
              Payment Method
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-4">
              <div className="flex items-center space-x-3">
                <RadioGroupItem
                  value="credit-card"
                  id="credit-card"
                  className="data-[state=checked]:bg-[#E08543] data-[state=checked]:border-[#E08543]"
                />
                <Label htmlFor="credit-card" className="flex items-center gap-2 cursor-pointer">
                  <CreditCard className="h-5 w-5 text-gray-600" /> Credit Card
                </Label>
              </div>
              {paymentMethod === "credit-card" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-8 pt-2">
                  <div className="col-span-full">
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input
                      id="cardNumber"
                      name="cardNumber"
                      type="text"
                      value={creditCardDetails.cardNumber}
                      onChange={handleCreditCardChange}
                      placeholder="XXXX XXXX XXXX XXXX"
                      required
                      className="focus:border-[#E08543] focus:ring-[#E08543]"
                    />
                  </div>
                  <div className="col-span-full">
                    <Label htmlFor="cardName">Name on Card</Label>
                    <Input
                      id="cardName"
                      name="cardName"
                      type="text"
                      value={creditCardDetails.cardName}
                      onChange={handleCreditCardChange}
                      required
                      className="focus:border-[#E08543] focus:ring-[#E08543]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="expiryDate">Expiry Date</Label>
                    <Input
                      id="expiryDate"
                      name="expiryDate"
                      type="text"
                      value={creditCardDetails.expiryDate}
                      onChange={handleCreditCardChange}
                      placeholder="MM/YY"
                      required
                      className="focus:border-[#E08543] focus:ring-[#E08543]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvv">CVV</Label>
                    <Input
                      id="cvv"
                      name="cvv"
                      type="text"
                      value={creditCardDetails.cvv}
                      onChange={handleCreditCardChange}
                      placeholder="XXX"
                      required
                      className="focus:border-[#E08543] focus:ring-[#E08543]"
                    />
                  </div>
                  <div className="col-span-full flex items-center space-x-2 mt-2">
                    <Checkbox
                      id="saveCard"
                      checked={saveCard}
                      onCheckedChange={(checked) => setSaveCard(checked as boolean)}
                      className="border-gray-300 data-[state=checked]:bg-[#E08543] data-[state=checked]:border-[#E08543]"
                    />
                    <Label htmlFor="saveCard" className="text-sm text-gray-600 cursor-pointer">
                      Save card for future purchases
                    </Label>
                  </div>
                </div>
              )}

              <Separator />

              <div className="flex items-center space-x-3">
                <RadioGroupItem
                  value="paypal"
                  id="paypal"
                  className="data-[state=checked]:bg-[#E08543] data-[state=checked]:border-[#E08543]"
                />
                <Label htmlFor="paypal" className="flex items-center gap-2 cursor-pointer">
                  <Paypal className="h-5 w-5 text-gray-600" /> PayPal
                </Label>
              </div>
              {paymentMethod === "paypal" && (
                <div className="pl-8 pt-2 text-sm text-gray-600">
                  You will be redirected to PayPal to complete your purchase.
                </div>
              )}
            </RadioGroup>
          </CardContent>
        </Card>
      </div>

      {/* Right Column: Order Summary */}
      <div className="lg:col-span-1">
        <Card className="sticky top-24">
          <CardHeader>
            <CardTitle className="text-xl font-bold" style={{ color: "#540808" }}>
              Order Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Items List */}
            <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center gap-4">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-md"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-800">{item.name}</h4>
                    <p className="text-sm text-gray-600">
                      Quantity: {item.quantity} x ${item.price.toFixed(2)}
                    </p>
                  </div>
                  <span className="font-semibold" style={{ color: "#540808" }}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <Separator />

            {/* Price Breakdown */}
            <div className="space-y-2 text-gray-700">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="flex items-center gap-1">
                  <Truck className="h-4 w-4 text-gray-500" /> ${shippingCost.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Tax ({taxRate * 100}%)</span>
                <span>${taxAmount.toFixed(2)}</span>
              </div>
            </div>

            <Separator />

            {/* Total */}
            <div className="flex justify-between items-center text-xl font-bold" style={{ color: "#540808" }}>
              <span>Order Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            {/* Place Order Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full text-white hover:bg-[#895129] transition-colors py-3"
              style={{ backgroundColor: "#E08543" }}
            >
              {isLoading ? "Processing Payment..." : "Place Order"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </form>
  )
}
