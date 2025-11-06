import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Package, Users, ShoppingBag } from "lucide-react"
import { RecentOrders } from "@/components/admin/recent-orders"
import { TopProducts } from "@/components/admin/top-products"

export default function AdminDashboardPage() {
  const dashboardMetrics = [
    {
      title: "Total Revenue",
      value: "$65,231.89",
      change: "+20.1% from last month",
      icon: DollarSign,
      color: "#E08543",
    },
    {
      title: "Women's Orders",
      value: "485",
      change: "+180.1% from last month",
      icon: ShoppingBag,
      color: "#895129",
    },
    {
      title: "Women's Styles in Stock",
      value: "8,731",
      change: "+19% from last month",
      icon: Package,
      color: "#540808",
    },
    {
      title: "Active Female Customers",
      value: "3,451",
      change: "+20% from last month",
      icon: Users,
      color: "#E08543",
    },
  ]

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold" style={{ color: "#540808" }}>
        Women's Fashion Dashboard
      </h2>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {dashboardMetrics.map((metric, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              <metric.icon className="h-4 w-4 text-muted-foreground" style={{ color: metric.color }} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" style={{ color: "#540808" }}>
                {metric.value}
              </div>
              <p className="text-xs text-muted-foreground">{metric.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-full lg:col-span-4">
          <CardHeader>
            <CardTitle className="text-xl font-bold" style={{ color: "#540808" }}>
              Recent Women's Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RecentOrders />
          </CardContent>
        </Card>
        <Card className="col-span-full lg:col-span-3">
          <CardHeader>
            <CardTitle className="text-xl font-bold" style={{ color: "#540808" }}>
              Top Selling Women's Styles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <TopProducts />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
