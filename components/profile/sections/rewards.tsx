"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Gift, Zap } from "lucide-react"

export function Rewards() {
  const points = 2450
  const pointsToNextTier = 550
  const totalPointsForTier = 3000

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold" style={{ color: "#540808" }}>
        Rewards Program
      </h2>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-bold" style={{ color: "#540808" }}>
            Your Points
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-600 text-sm">Current Points</p>
              <p className="text-4xl font-bold" style={{ color: "#E08543" }}>
                {points}
              </p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-600 text-sm">Member Tier</p>
              <p className="text-3xl font-bold" style={{ color: "#540808" }}>
                Silver
              </p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-600 text-sm">Lifetime Points</p>
              <p className="text-3xl font-bold" style={{ color: "#895129" }}>
                5,200
              </p>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <p className="font-semibold">Next Tier Progress (Gold)</p>
              <p className="text-sm text-gray-600">{pointsToNextTier} points away</p>
            </div>
            <Progress value={(points / totalPointsForTier) * 100} className="h-2" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-bold" style={{ color: "#540808" }}>
            Available Rewards
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <Gift className="h-6 w-6" style={{ color: "#E08543" }} />
                <div className="flex-1">
                  <p className="font-semibold" style={{ color: "#540808" }}>
                    $10 Off
                  </p>
                  <p className="text-sm text-gray-600 mb-3">500 points</p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full bg-transparent"
                    style={{ color: "#E08543", borderColor: "#E08543" }}
                  >
                    Redeem
                  </Button>
                </div>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <Zap className="h-6 w-6" style={{ color: "#E08543" }} />
                <div className="flex-1">
                  <p className="font-semibold" style={{ color: "#540808" }}>
                    Free Shipping
                  </p>
                  <p className="text-sm text-gray-600 mb-3">750 points</p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full bg-transparent"
                    style={{ color: "#E08543", borderColor: "#E08543" }}
                  >
                    Redeem
                  </Button>
                </div>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow opacity-50">
              <div className="flex items-start gap-3">
                <Gift className="h-6 w-6" style={{ color: "#E08543" }} />
                <div className="flex-1">
                  <p className="font-semibold" style={{ color: "#540808" }}>
                    $25 Off
                  </p>
                  <p className="text-sm text-gray-600 mb-3">1,500 points</p>
                  <Button size="sm" variant="outline" className="w-full bg-transparent" disabled>
                    Locked
                  </Button>
                </div>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow opacity-50">
              <div className="flex items-start gap-3">
                <Zap className="h-6 w-6" style={{ color: "#E08543" }} />
                <div className="flex-1">
                  <p className="font-semibold" style={{ color: "#540808" }}>
                    Exclusive Item
                  </p>
                  <p className="text-sm text-gray-600 mb-3">2,000 points</p>
                  <Button size="sm" variant="outline" className="w-full bg-transparent" disabled>
                    Locked
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
