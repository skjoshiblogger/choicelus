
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
    id: '495', 
    customer: 'Aggarwal Wholesale Bhandar-Anupgarh', 
    customerType: 'Distributor',
    date: '2025-09-02', 
    salesman: 'Lalchand',
    items: [
        { product: 'Amchur Powder', variant: '100gm', quantity: 30, price: 10 },
        { product: 'Channa Masala', variant: '100gm', quantity: 30, price: 12 },
        { product: 'Chat Masala', variant: '100gm', quantity: 40, price: 11 },
        { product: 'Garam Masala', variant: '10gm', quantity: 400, price: 1 },
        { product: 'Jeera Powder', variant: '100gm', quantity: 30, price: 15 },
        { product: 'Kashmiri Mirch', variant: '100gm', quantity: 30, price: 18 },
        { product: 'Meat Masala', variant: '10gm', quantity: 400, price: 1.5 },
        { product: 'Sunth Powder', variant: '100gm', quantity: 30, price: 14 },
        { product: 'Tea Masala', variant: '25gm', quantity: 40, price: 8 },
    ],
    total: 154.75
  },
];

export default function OrderDetailsPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { id } = params;

  const order = orders.find((o) => o.id === id);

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
    <div className="flex flex-col gap-4 max-w-4xl mx-auto">
       <div className="flex items-center justify-end print:hidden">
          <Button variant="default" onClick={handlePrint}>
            <Printer className="mr-2 h-4 w-4" /> Print Packing Slip
          </Button>
      </div>
       <Card className="p-6 print:shadow-none print:border-none">
        <CardHeader className="p-0 mb-6">
            <CardTitle className="text-3xl font-bold">Packing Slip</CardTitle>
            <div className="text-muted-foreground mt-2 space-y-1">
                <p><span className="font-semibold text-foreground">Order ID:</span> {order.id}</p>
                <p><span className="font-semibold text-foreground">Distributor:</span> {order.customer}</p>
                <p><span className="font-semibold text-foreground">Order Date:</span> {order.date}</p>
            </div>
        </CardHeader>
        <CardContent className="p-0">
            <h2 className="text-xl font-semibold mb-2">Order Items</h2>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[80px]">Sr No.</TableHead>
                        <TableHead>Product Name</TableHead>
                        <TableHead>Variant</TableHead>
                        <TableHead className="text-right">Quantity</TableHead>
                        <TableHead className="text-right">Packed Quantity</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {order.items.map((item, index) => (
                        <TableRow key={index}>
                            <TableCell>{index + 1}</TableCell>
                            <TableCell>{item.product}</TableCell>
                            <TableCell>{item.variant}</TableCell>
                            <TableCell className="text-right">{item.quantity}</TableCell>
                            <TableCell className="text-right"></TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
             <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-2">
                    <div className="border-b-2 border-dashed"></div>
                    <p className="text-center text-sm font-medium">Packed By</p>
                </div>
                 <div className="space-y-2">
                    <div className="border-b-2 border-dashed"></div>
                    <p className="text-center text-sm font-medium">Checked By</p>
                </div>
                 <div className="space-y-2">
                    <div className="border-b-2 border-dashed"></div>
                    <p className="text-center text-sm font-medium">Total Bags</p>
                </div>
            </div>
        </CardContent>
       </Card>
        <div className="flex justify-start items-center gap-2 print:hidden mt-4">
            <Button variant="secondary" onClick={() => router.push('/orders')} className="bg-green-600 hover:bg-green-700 text-white">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
            </Button>
            <Button variant="default" onClick={handleEdit} className="bg-blue-600 hover:bg-blue-700 text-white">
                <Edit className="mr-2 h-4 w-4" /> Edit Order
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">
                  <Trash2 className="mr-2 h-4 w-4" /> Delete Order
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
       <style jsx global>{`
          @media print {
            body {
              background: none !important;
            }
            main {
              padding: 0 !important;
            }
            .print\\:hidden {
              display: none !important;
            }
            .print\\:shadow-none {
              box-shadow: none !important;
            }
            .print\\:border-none {
              border: none !important;
            }
             @page {
                size: A5;
                margin: 1cm;
            }
          }
      `}</style>
    </div>
  );
}
