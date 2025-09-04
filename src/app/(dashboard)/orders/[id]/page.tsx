
'use client';

import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Printer, Edit, Trash2, ArrowLeft } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { use } from 'react';
import { Badge } from '@/components/ui/badge';

// Mock Data - in a real app, you'd fetch this
const orders = [
  { 
    id: 'ORD001', 
    customer: 'Liam Johnson', 
    customerType: 'Retailer',
    date: '2023-06-23', 
    salesman: 'John Doe',
    items: [
      { product: 'Aromatic Bliss Coffee Beans', variant: '250gm', quantity: 2, price: 15.99 },
      { product: 'Sunrise Citrus Tea', variant: '50 bags', quantity: 1, price: 8.49 },
    ],
    total: 40.47
  },
   { 
    id: 'ORD002', 
    customer: 'Olivia Smith', 
    customerType: 'Distributor',
    date: '2023-06-24', 
    salesman: 'Jane Smith',
    items: [
      { product: 'Meat Masala', variant: '100gm', quantity: 5, price: 20 },
      { product: 'Spicy Chili Oil', variant: '150ml', quantity: 2, price: 9.99 },
    ],
    total: 119.98
  },
  { 
    id: 'ORD003', 
    customer: 'Noah Williams', 
    customerType: 'Super Stockist',
    date: '2023-06-25', 
    salesman: 'John Doe',
    items: [
        { product: 'Garam Masala', variant: '10 mrp - 50 gm', quantity: 10, price: 10 },
        { product: 'Extra Virgin Olive Oil', variant: '500ml', quantity: 3, price: 18.25 },
    ],
    total: 154.75
  },
   { 
    id: 'ORD004', 
    customer: 'Emma Brown', 
    customerType: 'C&F',
    date: '2023-06-26', 
    salesman: 'Jane Smith',
    items: [
        { product: 'Aromatic Bliss Coffee Beans', variant: '1kg', quantity: 1, price: 54.99 },
    ],
    total: 54.99
  },
   { 
    id: 'ORD005', 
    customer: 'James Jones', 
    customerType: 'Retailer',
    date: '2023-06-27', 
    salesman: 'John Doe',
    items: [
        { product: 'Shambhar Masala', variant: '100gm', quantity: 8, price: 12 },
        { product: 'Gourmet Pasta', variant: '500gm', quantity: 4, price: 6.50 },
    ],
    total: 122.00
  },
   { 
    id: '493', 
    customer: 'Kamal Tea Company- Nohar', 
    customerType: 'Distributor',
    date: '2025-08-30', 
    salesman: 'Lalchand',
    items: [
        { product: 'Garam Masala', variant: '100gm', quantity: 9, price: 20.00 },
    ],
    total: 180.00
  },
];

export async function generateStaticParams() {
  return orders.map((order) => ({
    id: order.id,
  }))
}

export default function OrderDetailsPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const id = use(params).id;
  const orderId = id.startsWith('ORD') ? id : `ORD${id.padStart(3, '0')}`; // Handle both formats for now

  const order = orders.find((o) => o.id === id || o.id === orderId);

  if (!order) {
    return <div>Order not found</div>;
  }

  const handlePrint = () => {
    window.print();
  };

  const handleEdit = () => {
    router.push(`/orders/new?edit=${order.id}`);
  };

  const handleDelete = () => {
    console.log(`Deleting order ${order.id}`);
    router.push('/orders');
  };

  return (
    <div className="flex flex-col gap-4">
       <div className="flex items-center justify-between print:hidden">
          <Button variant="outline" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handlePrint}>
              <Printer className="mr-2 h-4 w-4" /> Print
            </Button>
            <Button variant="outline" onClick={handleEdit}>
              <Edit className="mr-2 h-4 w-4" /> Edit
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">
                  <Trash2 className="mr-2 h-4 w-4" /> Delete
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete the order.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete}>Continue</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
      </div>
       <Card className="p-6 print:shadow-none print:border-none">
        <CardHeader className="text-center p-0 mb-8">
            <CardTitle className="text-3xl">Packing Slip</CardTitle>
            <CardDescription>Order #{order.id}</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
            <div className="grid grid-cols-2 gap-4 mb-8">
                <div>
                    <h3 className="font-semibold mb-2">Ordered by</h3>
                    <p className="font-bold text-lg">{order.customer}</p>
                    <Badge variant="outline">{order.customerType}</Badge>
                </div>
                <div className="text-right">
                    <h3 className="font-semibold mb-2">Details</h3>
                    <p>Date: {order.date}</p>
                    <p>Salesman: {order.salesman}</p>
                </div>
            </div>

            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Product</TableHead>
                        <TableHead>Variant</TableHead>
                        <TableHead className="text-right">Quantity</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {order.items.map((item, index) => (
                        <TableRow key={index}>
                            <TableCell>{item.product}</TableCell>
                            <TableCell>{item.variant}</TableCell>
                            <TableCell className="text-right">{item.quantity}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
             <div className="mt-8 text-right">
                <p>Signature: _________________________</p>
            </div>
        </CardContent>
       </Card>
       <style jsx global>{`
          @media print {
            body {
              background: none !important;
            }
            main {
              padding: 0 !important;
            }
            .group\\/sidebar-wrapper > div:first-child, /* Sidebar */
            header, /* Header */
            .print\\:hidden {
              display: none;
            }
            .print\\:shadow-none {
              box-shadow: none !important;
            }
            .print\\:border-none {
              border: none !important;
            }
          }
      `}</style>
    </div>
  );
}
