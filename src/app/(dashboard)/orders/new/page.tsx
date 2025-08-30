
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

const products = [
  {
    name: 'Aromatic Bliss Coffee Beans',
    description: 'Rich, full-bodied coffee beans with notes of chocolate and caramel.',
    image: 'https://picsum.photos/400/300?random=1',
    variants: ['250gm', '500gm', '1kg'],
    price: 15.99,
    status: 'Active',
    aiHint: 'coffee beans'
  },
  {
    name: 'Sunrise Citrus Tea',
    description: 'A refreshing blend of green tea with orange and lemon peel.',
    image: 'https://picsum.photos/400/300?random=2',
    variants: ['50 bags', '100 bags'],
    price: 8.49,
    status: 'Active',
    aiHint: 'tea box'
  },
  {
    name: 'Organic Honey',
    description: 'Pure, unfiltered organic honey from wild blossoms.',
    image: 'https://picsum.photos/400/300?random=3',
    variants: ['250gm', '500gm'],
    price: 12.00,
    status: 'Upcoming',
    aiHint: 'honey jar'
  },
  {
    name: 'Spicy Chili Oil',
    description: 'Artisanal chili oil infused with Szechuan peppercorns.',
    image: 'https://picsum.photos/400/300?random=4',
    variants: ['150ml'],
    price: 9.99,
    status: 'Active',
    aiHint: 'chili oil'
  },
  {
    name: 'Gourmet Pasta',
    description: 'Handmade fettuccine pasta, perfect for any sauce.',
    image: 'https://picsum.photos/400/300?random=5',
    variants: ['500gm'],
    price: 6.50,
    status: 'Discontinued',
    aiHint: 'pasta package'
  },
  {
    name: 'Extra Virgin Olive Oil',
    description: 'Cold-pressed olive oil from Kalamata olives.',
    image: 'https://picsum.photos/400/300?random=6',
    variants: ['500ml', '750ml'],
    price: 18.25,
    status: 'Active',
    aiHint: 'olive oil'
  },
  {
    name: 'Meat Masala',
    description: 'A special blend of spices for delicious meat dishes.',
    image: 'https://picsum.photos/400/300?random=7',
    variants: ['10 mrp - 50 gm', '100gm'],
    price: 10,
    status: 'Active',
    aiHint: 'spice powder'
  },
  {
    name: 'Garam Masala',
    description: 'Aromatic blend of ground spices for authentic Indian cuisine.',
    image: 'https://picsum.photos/400/300?random=8',
    variants: ['10 mrp - 50 gm', '100gm'],
    price: 10,
    status: 'Active',
    aiHint: 'spices'
  },
  {
    name: 'Shambhar Masala',
    description: 'Flavorful spice mix for traditional South Indian sambar.',
    image: 'https://picsum.photos/400/300?random=9',
    variants: ['100gm'],
    price: 12,
    status: 'Active',
    aiHint: 'spice blend'
  },
];


export default function NewOrderPage() {
  const activeProducts = products.filter(p => p.status === 'Active');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [subtotal, setSubtotal] = useState(0);
  const [tax, setTax] = useState(0);
  const [total, setTotal] = useState(0);
  const TAX_RATE = 0.05;

  const handleQuantityChange = (productName: string, variant: string, quantity: string) => {
    const numQuantity = parseInt(quantity, 10) || 0;
    setQuantities(prev => ({
      ...prev,
      [`${productName}-${variant}`]: numQuantity
    }));
  };

  useEffect(() => {
    const newSubtotal = activeProducts.reduce((acc, product) => {
      return acc + product.variants.reduce((variantAcc, variant) => {
        const quantity = quantities[`${product.name}-${variant}`] || 0;
        return variantAcc + (quantity * product.price);
      }, 0);
    }, 0);

    const newTax = newSubtotal * TAX_RATE;
    const newTotal = newSubtotal + newTax;

    setSubtotal(newSubtotal);
    setTax(newTax);
    setTotal(newTotal);
  }, [quantities, activeProducts]);


  return (
    <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Create New Order</h1>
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
                                    <TableHead className="hidden md:table-cell">Price</TableHead>
                                    <TableHead className="w-full md:w-[50%]">Product & Variants</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {activeProducts.map(product => (
                                    <TableRow key={product.name} className="align-top">
                                        <TableCell className="font-medium hidden md:table-cell">{product.name}</TableCell>
                                        <TableCell className="hidden md:table-cell">${product.price.toFixed(2)}</TableCell>
                                        <TableCell>
                                            <div className="md:hidden font-medium mb-2">{product.name} - ${product.price.toFixed(2)}</div>
                                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2">
                                                {product.variants.map(variant => (
                                                    <div key={variant} className="flex flex-col gap-1">
                                                        <Label htmlFor={`${product.name}-${variant}`} className="text-sm whitespace-nowrap">{variant}</Label>
                                                        <Input
                                                          id={`${product.name}-${variant}`}
                                                          type="number"
                                                          placeholder="0"
                                                          className="w-full h-8"
                                                          min="0"
                                                          value={quantities[`${product.name}-${variant}`] || ''}
                                                          onChange={(e) => handleQuantityChange(product.name, variant, e.target.value)}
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
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                         <div className="flex justify-between">
                            <span>Tax (5%)</span>
                            <span>${tax.toFixed(2)}</span>
                        </div>
                         <div className="flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <Button className="w-full mt-4">Place Order</Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    </div>
  )
}
