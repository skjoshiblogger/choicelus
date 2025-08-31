
'use client';

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PlusCircle, Upload, Search, ListFilter, Eye, Trash2, Calendar, User, ShoppingBag } from "lucide-react"
import Link from "next/link"
import { useRouter } from 'next/navigation';
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const orders = [
  { id: '#493', customer: 'Kamal Tea Company- Nohar', status: 'pending', date: '2025-08-30', amount: '0.00', salesman: 'Lalchand', items: 9 },
  { id: '#491', customer: 'Hari Ram & Sons-RAISINGHNAGAR', status: 'pending', date: '2025-08-29', amount: '0.00', salesman: 'Lalchand', items: 14 },
  { id: '#492', customer: 'Shree B.T. Enterprises-Ellanabad', status: 'pending', date: '2025-08-29', amount: '0.00', salesman: 'Admin User', items: 4 },
  { id: '#490', customer: 'Mubhu Traders-Ganga Nagar', status: 'pending', date: '2025-08-28', amount: '0.00', salesman: 'Lalchand', items: 6 },
  { id: 'ORD001', customer: 'Liam Johnson', email: 'liam@example.com', status: 'Delivered', date: '2023-06-23', amount: '250.00', salesman: 'John Doe', items: 2 },
  { id: 'ORD002', customer: 'Olivia Smith', email: 'olivia@example.com', status: 'Dispatched', date: '2023-06-24', amount: '150.00', salesman: 'Jane Smith', items: 2 },
  { id: 'ORD003', customer: 'Noah Williams', email: 'noah@example.com', status: 'Pending', date: '2023-06-25', amount: '350.00', salesman: 'John Doe', items: 2 },
  { id: 'ORD004', customer: 'Emma Brown', email: 'emma@example.com', status: 'Delivered', date: '2023-06-26', amount: '450.00', salesman: 'Jane Smith', items: 1 },
];

export default function OrdersPage() {
  const router = useRouter();

  const handleRowClick = (orderId: string) => {
    // Remove hash for URL parameter
    router.push(`/orders/${orderId.replace('#', '')}`);
  };

  const getStatusVariant = (status: string) => {
      switch (status.toLowerCase()) {
          case 'pending': return 'destructive';
          case 'delivered': return 'secondary';
          case 'dispatched': return 'outline';
          default: return 'default';
      }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Order Management</h1>
            <p className="text-muted-foreground">Manage customer orders and track deliveries</p>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" className="h-9 gap-1">
            <Upload className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Export Pending Orders
            </span>
          </Button>
          <Button asChild size="sm" className="h-9 gap-1">
            <Link href="/orders/new">
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                New Order
              </span>
            </Link>
          </Button>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search orders..." className="pl-9" />
        </div>
        <Select>
            <SelectTrigger className="w-[180px]">
                <ListFilter className="h-3.5 w-3.5 mr-2" />
                <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="dispatched">Dispatched</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
        </Select>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
          {orders.map((order) => (
            <Card key={order.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                         <Avatar className="h-10 w-10 border">
                            <AvatarFallback>
                                <ShoppingBag />
                            </AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold text-lg">Order {order.id}</p>
                            <p className="text-sm text-muted-foreground">{order.customer}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleRowClick(order.id)}>
                            <Eye className="h-4 w-4" />
                        </Button>
                         <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
                 <div className="mt-4">
                    <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
                </div>
              </CardHeader>
              <CardContent className="flex-grow grid grid-cols-3 gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(order.date).toLocaleDateString()}</span>
                </div>
                 <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>{order.salesman}</span>
                </div>
                 <div className="flex items-center gap-2">
                    <span>{order.items} items</span>
                </div>
                 <div className="col-span-3 font-semibold text-foreground text-base">
                    <span>₹{order.amount}</span>
                </div>
              </CardContent>
              <CardFooter className="gap-2">
                <Button className="w-full" variant="default" disabled={order.status.toLowerCase() !== 'pending'}>Mark Dispatched</Button>
                <Button className="w-full" variant="destructive" disabled={order.status.toLowerCase() !== 'pending'}>Cancel</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
    </div>
  )
}
