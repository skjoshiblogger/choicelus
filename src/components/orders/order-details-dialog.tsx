
'use client';

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Eye, Printer } from "lucide-react";
import { type Order } from '@/app/(dashboard)/orders/page';

export function OrderDetailsDialog({ order }: { order: Order }) {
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

    const handlePrint = () => {
        setTimeout(() => {
            window.print();
        }, 100);
    }

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Eye className="h-4 w-4" />
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-3xl print:sm:max-w-full print:border-none print:shadow-none">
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
                 <DialogFooter className="print:hidden">
                    <Button variant="outline" onClick={handlePrint}>
                        <Printer className="mr-2 h-4 w-4" />
                        Print
                    </Button>
                </DialogFooter>
                 <style jsx global>{`
                    @media print {
                        body {
                            background: none !important;
                        }
                        main, header, .print-hidden {
                            display: none !important;
                        }
                        .print-visible {
                            display: block !important;
                        }
                        @page {
                          size: auto;
                          margin: 0.5in;
                        }
                    }
                `}</style>
            </DialogContent>
        </Dialog>
    )
}
