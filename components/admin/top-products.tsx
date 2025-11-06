import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const dummyTopProducts = [
  {
    id: 1,
    name: "Premium Cotton Shirt",
    sales: 150,
    revenue: 13350.0,
    image: "/placeholder.svg?height=50&width=50",
  },
  {
    id: 3,
    name: "Denim Jacket",
    sales: 90,
    revenue: 10800.0,
    image: "/placeholder.svg?height=50&width=50",
  },
  {
    id: 5,
    name: "High-Waisted Skirt",
    sales: 75,
    revenue: 4500.0,
    image: "/placeholder.svg?height=50&width=50",
  },
  {
    id: 2,
    name: "Slim Fit Chinos",
    sales: 60,
    revenue: 4500.0,
    image: "/placeholder.svg?height=50&width=50",
  },
  {
    id: 4,
    name: "Striped Knit Sweater",
    sales: 40,
    revenue: 3600.0,
    image: "/placeholder.svg?height=50&width=50",
  },
]

export function TopProducts() {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Product</TableHead>
            <TableHead className="text-right">Sales</TableHead>
            <TableHead className="text-right">Revenue</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {dummyTopProducts.map((product) => (
            <TableRow key={product.id}>
              <TableCell className="flex items-center gap-2">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-10 h-10 rounded-md object-cover"
                />
                <span className="font-medium">{product.name}</span>
              </TableCell>
              <TableCell className="text-right">{product.sales}</TableCell>
              <TableCell className="text-right">${product.revenue.toFixed(2)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
