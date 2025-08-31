

'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PlusCircle, Trash2, Send, ArrowLeft } from "lucide-react";
import Link from "next/link";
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

// Mock data, in a real app this would be fetched and managed more robustly
const products = [
  {
    name: 'Aromatic Bliss Coffee Beans',
    variants: [
      { name: '250gm', prices: { ret: 15.99, dist: 14.00, ss: 13.50, cnf: 12.00 } },
      { name: '500gm', prices: { ret: 28.99, dist: 26.00, ss: 24.00, cnf: 22.00 } },
      { name: '1kg', prices: { ret: 54.99, dist: 50.00, ss: 45.00, cnf: 40.00 } }
    ],
  },
  {
    name: 'Sunrise Citrus Tea',
    variants: [
      { name: '50 bags', prices: { ret: 8.49, dist: 7.50, ss: 7.00, cnf: 6.00 } },
      { name: '100 bags', prices: { ret: 15.49, dist: 14.00, ss: 12.50, cnf: 11.00 } }
    ],
  },
  { name: 'Spicy Chili Oil', variants: [{ name: '150ml', prices: { ret: 9.99, dist: 9.00, ss: 8.50, cnf: 8.00 } }] },
  { name: 'Meat Masala', variants: [{ name: '100gm', prices: { ret: 20.00, dist: 18.00, ss: 16.00, cnf: 14.00 } }] },
];

const customers = {
  'C&F': [
    { id: 'choice-cnf-001', name: 'Global Logistics' },
  ],
  'Super Stockist': [
      { id: 'choice-ss-001', name: 'National Distributors', parent: 'choice-cnf-001' },
      { id: 'choice-ss-002', name: 'Statewide Supplies', parent: 'choice-cnf-001' },
  ],
  'Distributor': [
    { id: 'choice-dbr-001', name: 'City Wholesalers', parent: 'choice-ss-001' },
    { id: 'choice-dbr-002', name: 'Regional Traders', parent: 'choice-ss-002' },
  ],
  'Retailer': [
    { id: 'choice-ret-001', name: 'Corner Store', parent: 'choice-dbr-001' },
    { id: 'choice-ret-002', name: 'Daily Needs', parent: 'choice-dbr-001' },
  ]
};

const userRoles = {
  'admin': ['C&F', 'Super Stockist', 'Distributor', 'Retailer'],
  'asm': ['C&F', 'Super Stockist', 'Distributor'],
  'so': ['Distributor', 'Retailer'],
  'salesman': ['Retailer']
};

const mockOrders = [
    { 
        id: 'ORD001',
        customer: 'City Wholesalers',
        customerType: 'Distributor',
        salesman: 'John Doe',
        items: [
            { product: 'Aromatic Bliss Coffee Beans', variant: '250gm', quantity: 2, price: 14.00 },
            { product: 'Sunrise Citrus Tea', variant: '50 bags', quantity: 1, price: 7.50 },
        ]
    },
];

type OrderItem = {
    product: string;
    variant: string;
    quantity: number;
    price: number;
}

const customerTypeToPriceKey = {
    'C&F': 'cnf',
    'Super Stockist': 'ss',
    'Distributor': 'dist',
    'Retailer': 'ret',
};

// A simplified user role for demonstration
const currentUserRole = 'admin'; // can be 'admin', 'asm', 'so', or 'salesman'

export default function NewOrderPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editOrderId = searchParams.get('edit');
  const isEditMode = !!editOrderId;

  const [step, setStep] = useState(1);
  const [orderType, setOrderType] = useState('');
  const [selectedParent, setSelectedParent] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [location, setLocation] = useState('');
  
  const [salesmanName, setSalesmanName] = useState("Admin User"); // Mocked logged-in user
  const [orderItems, setOrderItems] = useState<OrderItem[]>([{ product: '', variant: '', quantity: 1, price: 0 }]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (isEditMode) {
        const orderToEdit = mockOrders.find(o => o.id === editOrderId);
        if (orderToEdit) {
            setOrderItems(orderToEdit.items.map(item => ({...item})));
            setOrderType(orderToEdit.customerType);
            setSelectedCustomer(orderToEdit.customer);
            setStep(3); // Go directly to order form
        }
    }
  }, [isEditMode, editOrderId]);

  useEffect(() => {
    if (step === 3 && orderType === 'Retailer' && !isEditMode) {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            const mapsUrl = `https://www.google.com/maps?q=${latitude},${longitude}&z=18`;
            setLocation(mapsUrl);
          },
          (error) => {
            console.error("Error getting location: ", error);
            alert("Could not fetch location. Please ensure location services are enabled.");
          }
        );
      }
    }
  }, [step, orderType, isEditMode]);

  useEffect(() => {
    const newTotal = orderItems.reduce((acc, item) => acc + (item.quantity * item.price), 0);
    setTotal(newTotal);
  }, [orderItems]);

  const handleItemChange = (index: number, field: keyof OrderItem, value: string | number) => {
    const newItems = [...orderItems];
    const currentItem = newItems[index];

    if (field === 'product') {
        currentItem.product = value as string;
        currentItem.variant = '';
        currentItem.price = 0;
    } else if (field === 'variant') {
        const product = products.find(p => p.name === currentItem.product);
        const variant = product?.variants.find(v => v.name === value);
        currentItem.variant = value as string;
        const priceKey = customerTypeToPriceKey[orderType as keyof typeof customerTypeToPriceKey] || 'ret';
        currentItem.price = variant?.prices[priceKey as keyof typeof variant.prices] || 0;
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
    console.log("Order Submitted", { orderType, selectedCustomer, orderItems, total });
    router.push('/orders');
  };

  const handleBack = () => {
    if (step > 1) {
        setStep(step - 1);
        setSelectedCustomer('');
        setSelectedParent('');
        if (step === 2 && isEditMode) {
             router.push('/orders');
        }
    } else {
        router.push('/orders');
    }
  }

  const getParentType = (type: string) => {
      switch (type) {
          case 'Retailer': return 'Distributor';
          case 'Distributor': return 'Super Stockist';
          case 'Super Stockist': return 'C&F';
          default: return null;
      }
  }

  const renderStep1 = () => (
    <Card>
        <CardHeader>
            <CardTitle>Step 1: Select Order Type</CardTitle>
            <CardDescription>Who are you placing this order for?</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
            {userRoles[currentUserRole as keyof typeof userRoles].map(type => (
                <Button key={type} onClick={() => { setOrderType(type); setStep(2); }} className="w-full" size="lg">{type}</Button>
            ))}
        </CardContent>
    </Card>
  );

  const renderStep2 = () => {
      const parentType = getParentType(orderType);
      const parentList = parentType ? customers[parentType as keyof typeof customers] : [];
      const customerList = customers[orderType as keyof typeof customers].filter((c: any) => !parentType || c.parent === selectedParent);

      const handleParentSelection = (id: string) => {
          setSelectedParent(id);
      }
      
      const handleCustomerSelection = (id: string) => {
          const customer = customerList.find((c: any) => c.id === id);
          setSelectedCustomer(customer?.name || '');
          setStep(3);
      }

      return (
        <Card>
            <CardHeader>
                <CardTitle>Step 2: Select Customer</CardTitle>
                <CardDescription>Select the customer you are ordering for.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {parentType && (
                    <div className="space-y-2">
                        <Label>Select {parentType}</Label>
                        <Select onValueChange={handleParentSelection} required value={selectedParent}>
                            <SelectTrigger><SelectValue placeholder={`Select ${parentType}`} /></SelectTrigger>
                            <SelectContent>
                                {parentList.map((p: any) => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                )}

                 <div className="space-y-2">
                    <Label>Select {orderType}</Label>
                    <Select onValueChange={handleCustomerSelection} required disabled={!!parentType && !selectedParent}>
                        <SelectTrigger><SelectValue placeholder={`Select ${orderType}`} /></SelectTrigger>
                        <SelectContent>
                            {customerList.map((c: any) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                        </SelectContent>
                    </Select>
                 </div>

                 {orderType === 'Retailer' && selectedParent && (
                     <>
                        <div className="text-center text-sm text-muted-foreground my-4">OR</div>
                         <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="outline" className="w-full">
                                    <PlusCircle className="mr-2 h-4 w-4" /> Add New Retailer
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Add New Retailer</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        You will be redirected to the "Add New Customer" page. The new retailer will be assigned to the selected distributor. After saving, you will be brought back to this order.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction asChild>
                                    <Link href={`/customers/new?fromOrder=true&distributor=${selectedParent}`}>Continue</Link>
                                </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                     </>
                 )}
            </CardContent>
        </Card>
      );
  }

  const renderStep3 = () => (
    <form onSubmit={handleSubmit}>
        <Card>
            <CardHeader>
                <CardTitle>{isEditMode ? "Edit Order" : `New Order for ${selectedCustomer}`}</CardTitle>
                <CardDescription>Fill in the details to create the order. Prices are set for the <strong>{orderType}</strong> level.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="customer-name">Customer</Label>
                        <Input id="customer-name" value={selectedCustomer} readOnly />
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
                        {orderType === 'Retailer' ? (
                            <Input id="location" value={location} readOnly />
                        ) : (
                             <div className="relative">
                                <Input id="location" placeholder="Enter location" className="pr-10" />
                                <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                                    <Send className="h-4 w-4" />
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
                
                <div className="space-y-4">
                  <Label className="text-lg font-semibold">Order Items</Label>
                  {orderItems.map((item, index) => (
                    <div key={index} className="grid grid-cols-1 md:grid-cols-[1fr_1fr_0.5fr_0.5fr_auto] gap-4 p-4 border rounded-lg relative">
                       <div className="absolute top-2 right-2 md:hidden">
                         <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button type="button" variant="ghost" size="icon" className="h-7 w-7 text-destructive" disabled={orderItems.length === 1}>
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                    <AlertDialogDescription>This will remove the item from the order.</AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleRemoveItem(index)}>Remove Item</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                         </AlertDialog>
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
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button type="button" variant="ghost" size="icon" className="text-destructive" disabled={orderItems.length === 1}>
                                  <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                    <AlertDialogDescription>This will remove the item from the order.</AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleRemoveItem(index)}>Remove Item</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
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
  )

  return (
    <div className="flex flex-col gap-4 max-w-4xl mx-auto">
        <div className="flex items-center gap-4">
            {(step > 1 || isEditMode) && (
                <Button variant="outline" size="icon" onClick={handleBack}>
                    <ArrowLeft className="h-4 w-4" />
                </Button>
            )}
            <h1 className="text-3xl font-bold tracking-tight">{isEditMode ? "Edit Order" : "Create New Order"}</h1>
        </div>
        {step === 1 && !isEditMode && renderStep1()}
        {step === 2 && !isEditMode && renderStep2()}
        {step === 3 && renderStep3()}
    </div>
  )
}
