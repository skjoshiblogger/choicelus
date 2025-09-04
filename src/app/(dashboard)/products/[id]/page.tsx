
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter, useParams } from 'next/navigation'
import { useState } from "react";
import { PlusCircle, Trash2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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

// Mock data - in a real app, you'd fetch this based on the ID
const products = [
  {
    id: 'prod001',
    name: 'Aromatic Bliss Coffee Beans',
    packing: '40',
    variants: [
      { name: '250gm', prices: { cnf: '12.00', ss: '13.50', dist: '14.00', ret: '15.99' }, isCustom: false },
      { name: '500gm', prices: { cnf: '22.00', ss: '24.00', dist: '26.00', ret: '28.99' }, isCustom: false },
      { name: '1kg', prices: { cnf: '40.00', ss: '45.00', dist: '50.00', ret: '54.99' }, isCustom: false }
    ],
  },
  {
    id: 'prod007',
    name: 'Meat Masala',
    packing: '180',
    variants: [
        { name: '10 mrp - 50 gm', prices: { cnf: '7.00', ss: '8.00', dist: '9.00', ret: '10.00' }, isCustom: false },
        { name: '100gm', prices: { cnf: '14.00', ss: '16.00', dist: '18.00', ret: '20.00' }, isCustom: false }
    ],
  },
];

export async function generateStaticParams() {
    return products.map((product) => ({
        id: product.id,
    }))
}

const availableVariants = [
    '250gm',
    '500gm',
    '1kg',
    '50 bags',
    '100 bags',
    '150ml',
    '10 mrp - 50 gm',
    '100gm'
];


export default function EditProductPage() {
    const router = useRouter();
    const params = useParams();
    const { id } = params;
    const product = products.find(p => p.id === id) ?? products.find(p => p.id === 'prod001')!; // Fallback for demo
    
    const [variants, setVariants] = useState(product.variants.map(v => ({...v, isCustom: !availableVariants.includes(v.name)})));

    const handleAddVariant = () => {
        setVariants([...variants, { name: '', prices: { cnf: '', ss: '', dist: '', ret: '' }, isCustom: false }]);
    };

    const handleRemoveVariant = (index: number) => {
        const newVariants = variants.filter((_, i) => i !== index);
        setVariants(newVariants);
    };

    const handleVariantChange = (index: number, field: 'name' | 'cnf' | 'ss' | 'dist' | 'ret' , value: string) => {
        const newVariants = [...variants];
        if (field === 'name') {
            if (value === 'custom') {
                newVariants[index].isCustom = true;
                newVariants[index].name = '';
            } else {
                 newVariants[index].isCustom = false;
                 newVariants[index].name = value;
            }
        } else {
             newVariants[index].prices[field] = value;
        }
        setVariants(newVariants);
    };

    const handleCustomVariantChange = (index: number, value: string) => {
        const newVariants = [...variants];
        newVariants[index].name = value;
        setVariants(newVariants);
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form submitted for product:", id, { variants });
        router.push('/products');
    };

    return (
        <div className="flex flex-col gap-4">
            <h1 className="text-3xl font-bold tracking-tight">Edit Product</h1>
            <form onSubmit={handleSubmit}>
                <div className="grid gap-4 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <Card>
                            <CardHeader>
                                <CardTitle>Product Details</CardTitle>
                                <CardDescription>Product ID: {product.id}</CardDescription>
                            </CardHeader>
                             <CardContent className="grid gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="product-name">Product Name</Label>
                                    <Input id="product-name" defaultValue={product.name} required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="packing">Packing Details</Label>
                                    <Input id="packing" defaultValue={product.packing} required />
                                </div>
                                <div className="space-y-4">
                                    <Label className="text-lg font-semibold">Variants & Pricing</Label>
                                    {variants.map((variant, index) => (
                                        <div key={index} className="p-4 border rounded-lg space-y-4">
                                            <div className="flex items-end gap-4">
                                                <div className="grid gap-2 flex-1">
                                                    <Label htmlFor={`variant-name-${index}`} className="text-xs">Variant Name</Label>
                                                    {variant.isCustom ? (
                                                        <Input
                                                            id={`variant-name-${index}`}
                                                            placeholder="Enter custom variant"
                                                            value={variant.name}
                                                            onChange={(e) => handleCustomVariantChange(index, e.target.value)}
                                                            required
                                                        />
                                                    ) : (
                                                        <Select onValueChange={(value) => handleVariantChange(index, 'name', value)} value={variant.name} required>
                                                            <SelectTrigger><SelectValue placeholder="Select Variant" /></SelectTrigger>
                                                            <SelectContent>
                                                                {availableVariants.map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}
                                                                <SelectItem value="custom">Add Custom Variant</SelectItem>
                                                            </SelectContent>
                                                        </Select>
                                                    )}
                                                </div>
                                                <AlertDialog>
                                                    <AlertDialogTrigger asChild>
                                                        <Button type="button" variant="destructive" size="icon" disabled={variants.length === 1}>
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </AlertDialogTrigger>
                                                    <AlertDialogContent>
                                                        <AlertDialogHeader>
                                                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                            <AlertDialogDescription>This will remove the variant from the product.</AlertDialogDescription>
                                                        </AlertDialogHeader>
                                                        <AlertDialogFooter>
                                                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                            <AlertDialogAction onClick={() => handleRemoveVariant(index)}>Remove Variant</AlertDialogAction>
                                                        </AlertDialogFooter>
                                                    </AlertDialogContent>
                                                </AlertDialog>
                                            </div>
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                                <div className="grid gap-2">
                                                    <Label htmlFor={`variant-price-cnf-${index}`} className="text-xs">C&F Price (₹)</Label>
                                                    <Input id={`variant-price-cnf-${index}`} type="number" placeholder="0.00" value={variant.prices.cnf} onChange={(e) => handleVariantChange(index, 'cnf', e.target.value)} required />
                                                </div>
                                                <div className="grid gap-2">
                                                    <Label htmlFor={`variant-price-ss-${index}`} className="text-xs">Super Stockist Price (₹)</Label>
                                                    <Input id={`variant-price-ss-${index}`} type="number" placeholder="0.00" value={variant.prices.ss} onChange={(e) => handleVariantChange(index, 'ss', e.target.value)} required />
                                                </div>
                                                <div className="grid gap-2">
                                                    <Label htmlFor={`variant-price-dist-${index}`} className="text-xs">Distributor Price (₹)</Label>
                                                    <Input id={`variant-price-dist-${index}`} type="number" placeholder="0.00" value={variant.prices.dist} onChange={(e) => handleVariantChange(index, 'dist', e.target.value)} required />
                                                </div>
                                                <div className="grid gap-2">
                                                    <Label htmlFor={`variant-price-ret-${index}`} className="text-xs">Retailer Price (₹)</Label>
                                                    <Input id={`variant-price-ret-${index}`} type="number" placeholder="0.00" value={variant.prices.ret} onChange={(e) => handleVariantChange(index, 'ret', e.target.value)} required />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    <Button type="button" variant="outline" size="sm" onClick={handleAddVariant}>
                                        <PlusCircle className="mr-2 h-4 w-4" /> Add Another Variant
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                    <div className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Actions</CardTitle>
                            </CardHeader>
                            <CardContent>
                            <Button type="submit" className="w-full">Save Changes</Button>
                            <Button variant="outline" className="w-full mt-2" onClick={() => router.back()}>Cancel</Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </form>
        </div>
    )
}
