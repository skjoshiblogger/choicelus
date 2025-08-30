
'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PlusCircle, File } from "lucide-react"
import Link from "next/link"
import { useRouter } from 'next/navigation';

const orders = [
  { id: 'ORD001', customer: 'Liam Johnson', email: 'liam@example.com', status: 'Delivered', date: '2023-06-23', amount: '₹250.00', variant: 'secondary', salesman: 'John Doe' },
  { id: 'ORD002', customer: 'Olivia Smith', email: 'olivia@example.com', status: 'Dispatched', date: '2023-06-24', amount: '₹150.00', variant: 'outline', salesman: 'Jane Smith' },
  { id: 'ORD003', customer: 'Noah Williams', email: 'noah@example.com', status: 'Pending', date: '2023-06-25', amount: '₹350.00', variant: 'destructive', salesman: 'John Doe' },
  { id: 'ORD004', customer: 'Emma Brown', email: 'emma@example.com', status: 'Delivered', date: '2023-06-26', amount: '₹450.00', variant: 'secondary', salesman: 'Jane Smith' },
  { id: 'ORD005', customer: 'James Jones', email: 'james@example.com', status: 'Pending', date: '2023-06-27', amount: '₹550.00', variant: 'destructive', salesman: 'John Doe' },
];

export default function OrdersPage() {
  const router = useRouter();

  const handleRowClick = (orderId: string) => {
    router.push(`/orders/${orderId}`);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" className="h-8 gap-1">
            <File className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Export
            </span>
          </Button>
          <Button asChild size="sm" className="h-8 gap-1">
            <Link href="/orders/new">
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Create Order
              </span>
            </Link>
          </Button>
        </div>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order ID</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Salesman</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id} onClick={() => handleRowClick(order.id)} className="cursor-pointer">
              <TableCell className="font-medium">{order.id}</TableCell>
              <TableCell>
                <div className="font-medium">{order.customer}</div>
                <div className="text-sm text-muted-foreground">{order.email}</div>
              </TableCell>
              <TableCell>{order.salesman}</TableCell>
              <TableCell>
                <Badge variant={order.variant as any}>{order.status}</Badge>
              </TableCell>
              <TableCell>{order.date}</TableCell>
              <TableCell className="text-right">{order.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
