import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const dummyOrders = [
  {
    id: "ORD001",
    customer: "Alice Johnson",
    date: "2024-07-15",
    amount: 189.99,
    status: "Processing",
  },
  {
    id: "ORD002",
    customer: "Bob Williams",
    date: "2024-07-14",
    amount: 75.0,
    status: "Shipped",
  },
  {
    id: "ORD003",
    customer: "Charlie Brown",
    date: "2024-07-13",
    amount: 320.5,
    status: "Delivered",
  },
  {
    id: "ORD004",
    customer: "Diana Prince",
    date: "2024-07-12",
    amount: 45.99,
    status: "Pending",
  },
  {
    id: "ORD005",
    customer: "Eve Adams",
    date: "2024-07-11",
    amount: 110.0,
    status: "Processing",
  },
]

export function RecentOrders() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Processing":
        return { backgroundColor: "#E08543", color: "white" }
      case "Shipped":
        return { backgroundColor: "#895129", color: "white" }
      case "Delivered":
        return { backgroundColor: "#540808", color: "white" }
      case "Pending":
        return { backgroundColor: "gray", color: "white" }
      default:
        return { backgroundColor: "gray", color: "white" }
    }
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order ID</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {dummyOrders.map((order) => (
            <TableRow key={order.id}>
              <TableCell className="font-medium">{order.id}</TableCell>
              <TableCell>{order.customer}</TableCell>
              <TableCell>{order.date}</TableCell>
              <TableCell className="text-right">${order.amount.toFixed(2)}</TableCell>
              <TableCell>
                <Badge style={getStatusColor(order.status)}>{order.status}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
