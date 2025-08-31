

'use client';

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PlusCircle, Upload, Search, ListFilter, Eye, Trash2, Calendar as CalendarIcon, User, ShoppingBag, Send } from "lucide-react"
import Link from "next/link"
import { useRouter } from 'next/navigation';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose, DialogDescription } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useState, useMemo } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { DateRange } from "react-day-picker"
import { format, addDays } from "date-fns"
import { cn } from "@/lib/utils"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertDialogFooter,
  AlertDialogDescription,
} from "@/components/ui/alert-dialog"

const orders = [
  { 
    id: '#493', 
    customer: 'Kamal Tea Company- Nohar', 
    customerType: 'Distributor',
    status: 'pending', 
    date: '2025-08-30', 
    amount: '180.00', 
    salesman: 'Lalchand', 
    items: [{ product: 'Garam Masala', variant: '100gm', quantity: 9, price: 20.00 }],
    orderMethod: 'N/A'
  },
  { 
    id: '#492', 
    customer: 'Shree B.T. Enterprises-Ellanabad', 
    customerType: 'Distributor',
    status: 'pending', 
    date: '2025-08-29', 
    amount: '0.00', 
    salesman: 'Admin User', 
    items: [
        { product: 'Kashmiri Mirch', variant: '10gm', quantity: 20, price: 10 },
        { product: 'Kitchen King', variant: '10gm', quantity: 20, price: 12 },
        { product: 'Pani Puri Masala', variant: '100gm', quantity: 180, price: 15 },
        { product: 'Subji Masala', variant: '100gm', quantity: 10, price: 11 },
    ],
    orderMethod: 'N/A'
  },
  { 
    id: '#491', 
    customer: 'Hari Ram & Sons-RAISINGHNAGAR', 
    customerType: 'Distributor',
    status: 'pending', 
    date: '2025-08-29', 
    amount: '0.00', 
    salesman: 'Lalchand', 
    items: [],
    orderMethod: 'N/A'
  },
  { 
    id: '#490', 
    customer: 'Mubhu Traders-Ganga Nagar', 
    customerType: 'C&F',
    status: 'pending', 
    date: '2025-08-28', 
    amount: '0.00', 
    salesman: 'Lalchand', 
    items: [],
    orderMethod: 'N/A'
  },
  { 
    id: 'ORD001', 
    customer: 'Liam Johnson', 
    customerType: 'Retailer',
    email: 'liam@example.com', 
    status: 'Booked', 
    date: '2023-06-23', 
    amount: '40.47', 
    salesman: 'John Doe', 
    items: [
      { product: 'Aromatic Bliss Coffee Beans', variant: '250gm', quantity: 2, price: 15.99 },
      { product: 'Sunrise Citrus Tea', variant: '50 bags', quantity: 1, price: 8.49 },
    ],
    orderMethod: 'Online'
  },
  { 
    id: 'ORD002', 
    customer: 'Olivia Smith', 
    customerType: 'Distributor',
    email: 'olivia@example.com', 
    status: 'Dispatched', 
    date: '2023-06-24', 
    amount: '119.98', 
    salesman: 'Jane Smith', 
    items: [
      { product: 'Meat Masala', variant: '100gm', quantity: 5, price: 20 },
      { product: 'Spicy Chili Oil', variant: '150ml', quantity: 2, price: 9.99 },
    ],
    orderMethod: 'Phone'
  },
];

type Order = typeof orders[0];

function DatePickerWithRange({
  className,
  date,
  setDate,
}: React.HTMLAttributes<HTMLDivElement> & { date: DateRange | undefined, setDate: (date: DateRange | undefined) => void}) {
  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "w-full sm:w-[260px] justify-start text-left font-normal",
              !date && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "LLL dd, y")} -{" "}
                  {format(date.to, "LLL dd, y")}
                </>
              ) : (
                format(date.from, "LLL dd, y")
              )
            ) : (
              <span>Pick a date range</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={setDate}
            numberOfMonths={2}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}

// Mock function to simulate Excel export
const exportToExcel = (data: Order[]) => {
    const summary = new Map<string, { quantity: number, distributor: Set<string> }>();

    data.forEach(order => {
        const distributorName = order.customerType === 'Distributor' ? order.customer : 'N/A';
        order.items.forEach(item => {
            const key = `${item.product} - ${item.variant}`;
            if (summary.has(key)) {
                const current = summary.get(key)!;
                current.quantity += item.quantity;
                current.distributor.add(distributorName);
            } else {
                summary.set(key, { quantity: item.quantity, distributor: new Set([distributorName]) });
            }
        });
    });

    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Product,Total Quantity,Distributors\n";

    summary.forEach((value, key) => {
        const distributors = Array.from(value.distributor).join('; ');
        csvContent += `${key.replace(/,/g, '')},${value.quantity},"${distributors}"\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "pending_orders_summary.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}


export default function OrdersPage() {
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('all');
    const [salesman, setSalesman] = useState('all');
    const [distributor, setDistributor] = useState('all');
    const [dateRange, setDateRange] = useState<DateRange | undefined>({
        from: new Date(2023, 0, 1),
        to: new Date(),
    });

    const uniqueSalesmen = useMemo(() => ['all', ...Array.from(new Set(orders.map(o => o.salesman)))], []);
    const uniqueDistributors = useMemo(() => ['all', ...Array.from(new Set(orders.map(o => o.customer)))], []);
    
    const filteredOrders = useMemo(() => {
        return orders.filter(order => {
            const orderDate = new Date(order.date);
            const fromDate = dateRange?.from ? new Date(dateRange.from) : null;
            const toDate = dateRange?.to ? new Date(dateRange.to) : null;

            if (fromDate) fromDate.setHours(0,0,0,0);
            if (toDate) toDate.setHours(23,59,59,999);

            return (
                (order.id.toLowerCase().includes(search.toLowerCase()) || 
                 order.customer.toLowerCase().includes(search.toLowerCase())) &&
                (status === 'all' || order.status.toLowerCase() === status) &&
                (salesman === 'all' || order.salesman === salesman) &&
                (distributor === 'all' || order.customer === distributor) &&
                (!fromDate || orderDate >= fromDate) &&
                (!toDate || orderDate <= toDate)
            );
        });
    }, [search, status, salesman, distributor, dateRange]);


    const getStatusVariant = (status: string) => {
        switch (status.toLowerCase()) {
            case 'pending': return 'destructive';
            case 'delivered': return 'secondary';
            case 'dispatched': return 'default';
            case 'booked': return 'outline';
            default: return 'default';
        }
    }
    
    const handleExport = () => {
        const pending = orders.filter(o => o.status.toLowerCase() === 'pending');
        exportToExcel(pending);
    }
    
    const handleDeleteOrder = (orderId: string) => {
        console.log(`Deleting order ${orderId}`);
        // Here you would typically update your state to remove the order
    }

    return (
        <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Order Management</h1>
                <p className="text-muted-foreground">Manage customer orders and track deliveries</p>
            </div>
            <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" className="h-9 gap-1" onClick={handleExport}>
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
        
        <Card>
            <CardContent className="p-4 space-y-4">
                <div className="flex items-center gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search orders by ID or customer..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
                    </div>
                </div>
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <DatePickerWithRange date={dateRange} setDate={setDateRange} />
                    <Select value={salesman} onValueChange={setSalesman}>
                        <SelectTrigger>
                            <User className="h-3.5 w-3.5 mr-2" />
                            <SelectValue placeholder="Filter by Salesman" />
                        </SelectTrigger>
                        <SelectContent>
                            {uniqueSalesmen.map(s => <SelectItem key={s} value={s}>{s === 'all' ? 'All Salesmen' : s}</SelectItem>)}
                        </SelectContent>
                    </Select>
                     <Select value={distributor} onValueChange={setDistributor}>
                        <SelectTrigger>
                             <ShoppingBag className="h-3.5 w-3.5 mr-2" />
                            <SelectValue placeholder="Filter by Distributor" />
                        </SelectTrigger>
                        <SelectContent>
                             {uniqueDistributors.map(d => <SelectItem key={d} value={d}>{d === 'all' ? 'All Distributors' : d}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    <Select value={status} onValueChange={setStatus}>
                        <SelectTrigger>
                            <ListFilter className="h-3.5 w-3.5 mr-2" />
                            <SelectValue placeholder="Filter by Status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="booked">Booked (Retailer)</SelectItem>
                            <SelectItem value="dispatched">Dispatched</SelectItem>
                            <SelectItem value="delivered">Delivered</SelectItem>
                            <SelectItem value="cancelled">Cancelled</SelectItem>
                        </SelectContent>
                    </Select>
                 </div>
            </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
            {filteredOrders.map((order) => (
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
                            <Dialog>
                                <DialogTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                        <Eye className="h-4 w-4" />
                                    </Button>
                                </DialogTrigger>
                                <OrderDetailsDialog order={order} />
                            </Dialog>
                             <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            This action cannot be undone. This will permanently delete order {order.id}.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={() => handleDeleteOrder(order.id)}>Delete</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </div>
                    </div>
                    <div className="mt-4">
                        <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
                    </div>
                </CardHeader>
                <CardContent className="flex-grow grid grid-cols-3 gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <CalendarIcon className="h-4 w-4" />
                        <span>{new Date(order.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        <span>{order.salesman}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span>{order.items.length} items</span>
                    </div>
                    <div className="col-span-3 font-semibold text-foreground text-base">
                        <span>₹{order.amount}</span>
                    </div>
                </CardContent>
                <CardFooter className="gap-2">
                    <DispatchDialog order={order} />
                    <Button className="w-full" variant="destructive" disabled={order.status.toLowerCase() !== 'pending'}>Cancel</Button>
                </CardFooter>
                </Card>
            ))}
            </div>
        </div>
    )
}

function DispatchDialog({ order }: { order: Order }) {
    const isDispatchable = order.status.toLowerCase() === 'pending' && order.customerType !== 'Retailer';
    const [bags, setBags] = useState('');
    const [transport, setTransport] = useState('');

    const handleDispatch = () => {
        if (!bags || !transport) {
            alert("Please fill in all fields.");
            return;
        }
        console.log(`Dispatching order ${order.id} with ${bags} bags via ${transport}`);
        // Here you would update the order status in your backend
    }

    return (
         <Dialog>
            <DialogTrigger asChild>
                <Button className="w-full" variant="default" disabled={!isDispatchable}>
                    <Send className="mr-2 h-4 w-4" /> Mark Dispatched
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Dispatch Order: {order.id}</DialogTitle>
                    <DialogDescription>Enter the dispatch details for this order.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="total-bags">Total Bags</Label>
                        <Input id="total-bags" type="number" placeholder="Enter number of bags" value={bags} onChange={(e) => setBags(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="transport-name">Transport Name</Label>
                        <Input id="transport-name" placeholder="Enter name of transport" value={transport} onChange={(e) => setTransport(e.target.value)} />
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                    <Button onClick={handleDispatch}>Confirm Dispatch</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

function OrderDetailsDialog({ order }: { order: Order }) {
    const getStatusVariant = (status: string) => {
        switch (status.toLowerCase()) {
            case 'pending': return 'destructive';
            case 'delivered': return 'secondary';
            case 'dispatched': return 'default';
            case 'booked': return 'outline';
            default: return 'default';
        }
    }

    const totalAmount = order.items.reduce((acc, item) => acc + (item.quantity * item.price), 0);

    return (
        <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Order ID</p>
                    <p className="font-semibold">{order.id}</p>
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Date</p>
                    <p className="font-semibold">{new Date(order.date).toLocaleDateString()}</p>
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Salesman</p>
                    <p className="font-semibold">{order.salesman}</p>
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Ordered by</p>
                    <p className="font-semibold">{order.customer}</p>
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Status</p>
                    <Badge variant={getStatusVariant(order.status)} className="w-fit">{order.status}</Badge>
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">Order Method</p>
                    <p className="font-semibold">{order.orderMethod}</p>
                </div>
            </div>
            <div>
                <h3 className="text-lg font-semibold mb-2">Order Items</h3>
                <Card>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Product</TableHead>
                                    <TableHead className="text-center">Quantity</TableHead>
                                    <TableHead className="text-right">Price</TableHead>
                                    <TableHead className="text-right">Total</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {order.items.map((item, index) => (
                                    <TableRow key={index}>
                                        <TableCell>
                                            <div className="font-medium">{item.product}</div>
                                            <div className="text-sm text-muted-foreground">{item.variant}</div>
                                        </TableCell>
                                        <TableCell className="text-center">{item.quantity}</TableCell>
                                        <TableCell className="text-right">₹{item.price.toFixed(2)}</TableCell>
                                        <TableCell className="text-right">₹{(item.quantity * item.price).toFixed(2)}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
            <div className="flex justify-end">
                <div className="w-full max-w-xs space-y-2">
                    <div className="flex justify-between font-semibold text-lg">
                        <span>Total Amount:</span>
                        <span>₹{totalAmount.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
        </DialogContent>
    )
}

    
