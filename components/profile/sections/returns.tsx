"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FileText, Download } from "lucide-react"

const returns = [
  {
    id: "RET-2024-001",
    orderDate: "December 10, 2024",
    returnDate: "December 20, 2024",
    reason: "Item not as described",
    status: "Approved",
    refundAmount: 129.99,
    label: "Return Label",
  },
  {
    id: "RET-2024-002",
    orderDate: "November 28, 2024",
    returnDate: "December 5, 2024",
    reason: "Size too small",
    status: "In Transit",
    refundAmount: 79.99,
    label: "Return Label",
  },
]

export function Returns() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return { backgroundColor: "#540808", color: "white" }
      case "In Transit":
        return { backgroundColor: "#E08543", color: "white" }
      case "Completed":
        return { backgroundColor: "#895129", color: "white" }
      default:
        return { backgroundColor: "gray", color: "white" }
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold" style={{ color: "#540808" }}>
        Returns & Refunds
      </h2>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Return Policy</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-gray-700">
          <p>We want you to love your purchase. If you're not completely satisfied, we offer:</p>
          <ul className="list-disc list-inside space-y-2">
            <li>30-day return period from the date of purchase</li>
            <li>Free returns for defective or incorrect items</li>
            <li>Full refund or exchange within 30 days</li>
            <li>Original shipping fees are non-refundable for regular returns</li>
          </ul>
        </CardContent>
      </Card>

      {returns.length > 0 ? (
        <div className="space-y-4">
          <h3 className="text-xl font-bold" style={{ color: "#540808" }}>
            Your Returns
          </h3>
          {returns.map((returnItem) => (
            <Card key={returnItem.id}>
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <p className="font-semibold text-lg" style={{ color: "#540808" }}>
                        {returnItem.id}
                      </p>
                      <Badge style={getStatusColor(returnItem.status)}>{returnItem.status}</Badge>
                    </div>
                    <div className="text-sm text-gray-600 space-y-1 mb-3">
                      <p>Order Date: {returnItem.orderDate}</p>
                      <p>Return Date: {returnItem.returnDate}</p>
                      <p>Reason: {returnItem.reason}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3">
                    <div className="text-right">
                      <p className="text-gray-600 text-sm">Refund Amount</p>
                      <p className="text-2xl font-bold" style={{ color: "#E08543" }}>
                        ${returnItem.refundAmount}
                      </p>
                    </div>
                    <Button size="sm" variant="outline" style={{ color: "#E08543", borderColor: "#E08543" }}>
                      <Download className="h-4 w-4 mr-2" />
                      {returnItem.label}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="py-12 text-center">
            <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">No returns at this time</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
