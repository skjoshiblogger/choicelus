
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const products = [
  {
    name: 'Aromatic Bliss Coffee Beans',
    description: 'Rich, full-bodied coffee beans with notes of chocolate and caramel.',
    image: 'https://picsum.photos/400/300?random=1',
    variants: [
      { name: '250gm', price: 15.99 },
      { name: '500gm', price: 28.99 },
      { name: '1kg', price: 54.99 }
    ],
    status: 'Active',
    aiHint: 'coffee beans'
  },
  {
    name: 'Sunrise Citrus Tea',
    description: 'A refreshing blend of green tea with orange and lemon peel.',
    image: 'https://picsum.photos/400/300?random=2',
    variants: [
      { name: '50 bags', price: 8.49 },
      { name: '100 bags', price: 15.49 }
    ],
    status: 'Active',
    aiHint: 'tea box'
  },
  {
    name: 'Organic Honey',
    description: 'Pure, unfiltered organic honey from wild blossoms.',
    image: 'https://picsum.photos/400/300?random=3',
    variants: [
        { name: '250gm', price: 12.00 },
        { name: '500gm', price: 22.00 }
    ],
    status: 'Upcoming',
    aiHint: 'honey jar'
  },
  {
    name: 'Spicy Chili Oil',
    description: 'Artisanal chili oil infused with Szechuan peppercorns.',
    image: 'https://picsum.photos/400/300?random=4',
    variants: [
        { name: '150ml', price: 9.99 }
    ],
    status: 'Active',
    aiHint: 'chili oil'
  },
  {
    name: 'Gourmet Pasta',
    description: 'Handmade fettuccine pasta, perfect for any sauce.',
    image: 'https://picsum.photos/400/300?random=5',
    variants: [
        { name: '500gm', price: 6.50 }
    ],
    status: 'Discontinued',
    aiHint: 'pasta package'
  },
  {
    name: 'Extra Virgin Olive Oil',
    description: 'Cold-pressed olive oil from Kalamata olives.',
    image: 'https://picsum.photos/400/300?random=6',
    variants: [
        { name: '500ml', price: 18.25 },
        { name: '750ml', price: 25.50 }
    ],
    status: 'Active',
    aiHint: 'olive oil'
  },
  {
    name: 'Meat Masala',
    description: 'A special blend of spices for delicious meat dishes.',
    image: 'https://picsum.photos/400/300?random=7',
    variants: [
        { name: '10 mrp - 50 gm', price: 10 },
        { name: '100gm', price: 20 }
    ],
    status: 'Active',
    aiHint: 'spice powder'
  },
  {
    name: 'Garam Masala',
    description: 'Aromatic blend of ground spices for authentic Indian cuisine.',
    image: 'https://picsum.photos/400/300?random=8',
    variants: [
        { name: '10 mrp - 50 gm', price: 10 },
        { name: '100gm', price: 20 }
    ],
    status: 'Active',
    aiHint: 'spices'
  },
  {
    name: 'Shambhar Masala',
    description: 'Flavorful spice mix for traditional South Indian sambar.',
    image: 'https://picsum.photos/400/300?random=9',
    variants: [
        { name: '100gm', price: 12 }
    ],
    status: 'Active',
    aiHint: 'spice blend'
  },
];

const mockOrders = [
    { 
        id: 'ORD001', 
        items: [
            { product: 'Aromatic Bliss Coffee Beans', variant: '250gm', quantity: 2, price: 15.99 },
            { product: 'Sunrise Citrus Tea', variant: '50 bags', quantity: 1, price: 8.49 },
        ]
    },
];

export default function NewOrderPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editOrderId = searchParams.get('edit');
  const isEditMode = !!editOrderId;
  
  const activeProducts = products.filter(p => p.status === 'Active');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [subtotal, setSubtotal] = useState(0);
  const [tax, setTax] = useState(0);
  const [total, setTotal] = useState(0);
  const TAX_RATE = 0.05;

  useEffect(() => {
    if (isEditMode) {
        const orderToEdit = mockOrders.find(o => o.id === editOrderId);
        if (orderToEdit) {
            const initialQuantities = orderToEdit.items.reduce((acc, item) => {
                acc[`${item.product}-${item.variant}`] = item.quantity;
                return acc;
            }, {} as Record<string, number>);
            setQuantities(initialQuantities);
        }
    }
  }, [isEditMode, editOrderId]);


  const handleQuantityChange = (productName: string, variantName: string, quantity: string) => {
    const numQuantity = parseInt(quantity, 10);
     if (isNaN(numQuantity) || numQuantity < 0) {
      setQuantities(prev => {
        const newQuantities = { ...prev };
        delete newQuantities[`${productName}-${variantName}`];
        return newQuantities;
      });
    } else {
      setQuantities(prev => ({
        ...prev,
        [`${productName}-${variantName}`]: numQuantity
      }));
    }
  };

  useEffect(() => {
    const newSubtotal = activeProducts.reduce((acc, product) => {
      return acc + product.variants.reduce((variantAcc, variant) => {
        const quantity = quantities[`${product.name}-${variant.name}`] || 0;
        return variantAcc + (quantity * variant.price);
      }, 0);
    }, 0);

    const newTax = newSubtotal * TAX_RATE;
    const newTotal = newSubtotal + newTax;

    setSubtotal(newSubtotal);
    setTax(newTax);
    setTotal(newTotal);
  }, [quantities, activeProducts]);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Order Submitted", { quantities, total });
    router.push('/orders');
  };

  return (
    <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold tracking-tight">{isEditMode ? "Edit Order" : "Create New Order"}</h1>
        <form onSubmit={handleSubmit}>
            <div className="grid gap-4 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Products</CardTitle>
                            <CardDescription>Enter quantities for the products you want to order.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[30%] hidden md:table-cell">Product</TableHead>
                                        <TableHead className="w-full md:w-[70%]">Variants</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {activeProducts.map(product => (
                                        <TableRow key={product.name} className="align-top">
                                            <TableCell className="font-medium hidden md:table-cell">{product.name}</TableCell>
                                            <TableCell>
                                                <div className="md:hidden font-medium mb-2">{product.name}</div>
                                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2">
                                                    {product.variants.map(variant => (
                                                        <div key={variant.name} className="flex flex-col gap-1">
                                                            <Label htmlFor={`${product.name}-${variant.name}`} className="text-sm whitespace-nowrap">{variant.name}</Label>
                                                            <Input
                                                              id={`${product.name}-${variant.name}`}
                                                              type="number"
                                                              placeholder="0"
                                                              className="w-full h-8"
                                                              min="0"
                                                              value={quantities[`${product.name}-${variant.name}`] || ''}
                                                              onChange={(e) => handleQuantityChange(product.name, variant.name, e.target.value)}
                                                            />
                                                        </div>
                                                    ))}
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
                <div className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Customer</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label htmlFor="distributor">Distributor / Retailer</Label>
                                <Input id="distributor" placeholder="Search customer..."/>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Order Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>₹{subtotal.toFixed(2)}</span>
                            </div>
                             <div className="flex justify-between">
                                <span>Tax (5%)</span>
                                <span>₹{tax.toFixed(2)}</span>
                            </div>
                             <div className="flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>₹{total.toFixed(2)}</span>
                            </div>
                            <Button type="submit" className="w-full mt-4">{isEditMode ? "Update Order" : "Place Order"}</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </form>
    </div>
  )
}
