"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CheckoutForm } from "@/components/checkout/checkout-form"
import { PaymentConfirmation } from "@/components/checkout/payment-confirmation"
import { useCart } from "@/lib/cart-context"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function CheckoutPage() {
  const { items } = useCart()
  const [paymentConfirmed, setPaymentConfirmed] = useState(false)
  const [orderId, setOrderId] = useState<string | null>(null)
  const [orderTotal, setOrderTotal] = useState<number | null>(null)

  const handlePaymentConfirmation = (id: string, total: number) => {
    setOrderId(id)
    setOrderTotal(total)
    setPaymentConfirmed(true)
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 py-12 px-4 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4" style={{ color: "#540808" }}>
              Your Cart is Empty
            </h1>
            <p className="text-gray-600 mb-8">Add items to your cart before proceeding to checkout.</p>
            <Button asChild size="lg" style={{ backgroundColor: "#E08543" }} className="text-white hover:bg-[#895129]">
              <Link href="/shop">Continue Shopping</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          {!paymentConfirmed ? (
            <CheckoutForm cartItems={items} onPaymentConfirmed={handlePaymentConfirmation} />
          ) : (
            <PaymentConfirmation orderId={orderId} orderTotal={orderTotal} />
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
