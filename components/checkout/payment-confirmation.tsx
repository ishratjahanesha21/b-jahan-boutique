import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function PaymentConfirmation({ orderId, orderTotal }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <Card className="w-full max-w-md p-8 shadow-lg">
        <CardHeader className="flex flex-col items-center">
          <CheckCircle className="h-20 w-20 mb-4" style={{ color: "#E08543" }} />
          <CardTitle className="text-3xl font-bold mb-2" style={{ color: "#540808" }}>
            Order Confirmed!
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-lg text-gray-700">Thank you for your purchase.</p>
          {orderId && (
            <p className="text-md text-gray-600">
              Your Order ID is:{" "}
              <span className="font-semibold" style={{ color: "#540808" }}>
                {orderId}
              </span>
            </p>
          )}
          {orderTotal && (
            <p className="text-md text-gray-600">
              Total Paid:{" "}
              <span className="font-semibold" style={{ color: "#E08543" }}>
                ${orderTotal.toFixed(2)}
              </span>
            </p>
          )}
          <p className="text-sm text-gray-500">
            You will receive an email confirmation shortly with your order details.
          </p>
          <div className="flex flex-col gap-4 mt-8">
            <Button
              asChild
              size="lg"
              className="text-white hover:bg-[#895129] transition-colors py-3"
              style={{ backgroundColor: "#E08543" }}
            >
              <Link href="/shop">Continue Shopping</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 hover:bg-gray-100 py-3 bg-transparent"
              style={{ borderColor: "#540808", color: "#540808" }}
            >
              <Link href="/account/orders">View Order History</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
