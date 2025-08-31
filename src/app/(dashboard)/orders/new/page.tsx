

'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PlusCircle, Trash2, Send } from "lucide-react";

const products = [
  {
    name: 'Aromatic Bliss Coffee Beans',
    variants: [
      { name: '250gm', price: 15.99 },
      { name: '500gm', price: 28.99 },
      { name: '1kg', price: 54.99 }
    ],
  },
  {
    name: 'Sunrise Citrus Tea',
    variants: [
      { name: '50 bags', price: 8.49 },
      { name: '100 bags', price: 15.49 }
    ],
  },
  {
    name: 'Spicy Chili Oil',
    variants: [
        { name: '150ml', price: 9.99 }
    ],
  },
  {
    name: 'Extra Virgin Olive Oil',
    variants: [
        { name: '500ml', price: 18.25 },
        { name: '750ml', price: 25.50 }
    ],
  },
  {
    name: 'Meat Masala',
    variants: [
        { name: '10 mrp - 50 gm', price: 10 },
        { name: '100gm', price: 20 }
    ],
  },
  {
    name: 'Garam Masala',
    variants: [
        { name: '10 mrp - 50 gm', price: 10 },
        { name: '100gm', price: 20 }
    ],
  },
  {
    name: 'Shambhar Masala',
    variants: [
        { name: '100gm', price: 12 }
    ],
  },
];

const distributors = [
  { id: '1', name: 'Global Logistics' },
  { id: '2', name: 'National Distributors' },
  { id: '3', name: 'City Wholesalers' },
];

const mockOrders = [
    { 
        id: 'ORD001',
        distributor: '1',
        salesman: 'John Doe',
        orderThrough: 'Phone',
        packType: 'Standard',
        location: 'New York, NY',
        specialNote: 'Fragile items, handle with care.',
        items: [
            { product: 'Aromatic Bliss Coffee Beans', variant: '250gm', quantity: 2, price: 15.99 },
            { product: 'Sunrise Citrus Tea', variant: '50 bags', quantity: 1, price: 8.49 },
        ]
    },
];

type OrderItem = {
    product: string;
    variant: string;
    quantity: number;
    price: number;
}

export default function NewOrderPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editOrderId = searchParams.get('edit');
  const isEditMode = !!editOrderId;
  
  const [salesmanName, setSalesmanName] = useState("Admin User"); // Mocked logged-in user
  const [orderItems, setOrderItems] = useState<OrderItem[]>([{ product: '', variant: '', quantity: 1, price: 0 }]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (isEditMode) {
        const orderToEdit = mockOrders.find(o => o.id === editOrderId);
        if (orderToEdit) {
            setOrderItems(orderToEdit.items.map(item => ({...item})));
        }
    }
  }, [isEditMode, editOrderId]);

  useEffect(() => {
    const newTotal = orderItems.reduce((acc, item) => acc + (item.quantity * item.price), 0);
    setTotal(newTotal);
  }, [orderItems]);

  const handleItemChange = (index: number, field: keyof OrderItem, value: string | number) => {
    const newItems = [...orderItems];
    const currentItem = newItems[index];

    if (field === 'product') {
        const product = products.find(p => p.name === value);
        currentItem.product = value as string;
        currentItem.variant = '';
        currentItem.price = 0;
    } else if (field === 'variant') {
        const product = products.find(p => p.name === currentItem.product);
        const variant = product?.variants.find(v => v.name === value);
        currentItem.variant = value as string;
        currentItem.price = variant?.price || 0;
    } else if (field === 'quantity') {
        currentItem.quantity = Number(value) >= 1 ? Number(value) : 1;
    }
    
    setOrderItems(newItems);
  };
  
  const handleAddItem = () => {
    setOrderItems([...orderItems, { product: '', variant: '', quantity: 1, price: 0 }]);
  };

  const handleRemoveItem = (index: number) => {
    const newItems = orderItems.filter((_, i) => i !== index);
    setOrderItems(newItems);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Order Submitted", { orderItems, total });
    router.push('/orders');
  };

  return (
    <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold tracking-tight">{isEditMode ? "Edit Order" : "Create New Order"}</h1>
        <form onSubmit={handleSubmit}>
            <Card>
                <CardHeader>
                    <CardTitle>Order Details</CardTitle>
                    <CardDescription>Fill in the details to create a new order.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="distributor">Distributor</Label>
                            <Select required>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select Distributor" />
                                </SelectTrigger>
                                <SelectContent>
                                    {distributors.map(d => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="salesman-name">Salesman Name</Label>
                            <Input id="salesman-name" value={salesmanName} readOnly />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="order-through">Order Through</Label>
                            <Input id="order-through" placeholder="e.g., Phone, WhatsApp, Direct" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="pack-type">Pack Type</Label>
                            <Input id="pack-type" placeholder="e.g., Standard, Premium, Bulk" />
                        </div>
                         <div className="space-y-2 md:col-span-2">
                            <Label htmlFor="location">Location</Label>
                            <div className="relative">
                                <Input id="location" placeholder="Enter location" className="pr-10" />
                                <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                                    <Send className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                    
                    <div className="space-y-4">
                      <Label className="text-lg font-semibold">Order Items</Label>
                      {orderItems.map((item, index) => (
                        <div key={index} className="grid grid-cols-1 md:grid-cols-[1fr_1fr_0.5fr_0.5fr_auto] gap-4 p-4 border rounded-lg relative">
                           <div className="absolute top-2 right-2 md:hidden">
                             <Button type="button" variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => handleRemoveItem(index)}>
                                <Trash2 className="h-4 w-4" />
                             </Button>
                           </div>
                           <div className="space-y-2">
                             <Label htmlFor={`product-${index}`}>Product</Label>
                             <Select onValueChange={(value) => handleItemChange(index, 'product', value)} value={item.product} required>
                                <SelectTrigger><SelectValue placeholder="Select Product" /></SelectTrigger>
                                <SelectContent>
                                    {products.map(p => <SelectItem key={p.name} value={p.name}>{p.name}</SelectItem>)}
                                </SelectContent>
                             </Select>
                           </div>
                           <div className="space-y-2">
                             <Label htmlFor={`variant-${index}`}>Variant</Label>
                              <Select onValueChange={(value) => handleItemChange(index, 'variant', value)} value={item.variant} required disabled={!item.product}>
                                <SelectTrigger><SelectValue placeholder="Select Variant" /></SelectTrigger>
                                <SelectContent>
                                    {products.find(p => p.name === item.product)?.variants.map(v => <SelectItem key={v.name} value={v.name}>{v.name}</SelectItem>)}
                                </SelectContent>
                             </Select>
                           </div>
                           <div className="space-y-2">
                             <Label htmlFor={`quantity-${index}`}>Quantity</Label>
                             <Input id={`quantity-${index}`} type="number" min="1" value={item.quantity} onChange={(e) => handleItemChange(index, 'quantity', e.target.value)} required />
                           </div>
                           <div className="space-y-2">
                             <Label htmlFor={`price-${index}`}>Price (₹)</Label>
                             <Input id={`price-${index}`} type="number" value={item.price.toFixed(2)} readOnly />
                           </div>
                           <div className="hidden md:flex items-end">
                             <Button type="button" variant="ghost" size="icon" className="text-destructive" onClick={() => handleRemoveItem(index)} disabled={orderItems.length === 1}>
                                <Trash2 className="h-4 w-4" />
                             </Button>
                           </div>
                        </div>
                      ))}
                       <Button type="button" variant="outline" onClick={handleAddItem}>
                          <PlusCircle className="mr-2 h-4 w-4" /> Add Item
                       </Button>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="special-note">Special Note</Label>
                        <Textarea id="special-note" placeholder="Any special instructions..." />
                    </div>

                    <div className="flex justify-end items-center gap-4 pt-4 border-t">
                        <span className="text-xl font-bold">Total: ₹{total.toFixed(2)}</span>
                        <Button type="submit" size="lg">{isEditMode ? "Update Order" : "Place Order"}</Button>
                    </div>

                </CardContent>
            </Card>
        </form>
    </div>
  )
}

    