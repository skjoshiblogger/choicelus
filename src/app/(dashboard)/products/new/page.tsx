
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from 'next/navigation'
import { useState } from "react";
import { PlusCircle, Trash2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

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

export default function NewProductPage() {
  const router = useRouter();
  const [variants, setVariants] = useState([{ name: '', mrp: '', isCustom: false }]);

  const handleAddVariant = () => {
    setVariants([...variants, { name: '', mrp: '', isCustom: false }]);
  };

  const handleRemoveVariant = (index: number) => {
    const newVariants = variants.filter((_, i) => i !== index);
    setVariants(newVariants);
  };

  const handleVariantChange = (index: number, field: 'name' | 'mrp', value: string) => {
    const newVariants = [...variants];
    newVariants[index][field] = value;
    if (field === 'name' && value === 'custom') {
        newVariants[index].isCustom = true;
        newVariants[index].name = '';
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
    console.log("Form submitted", { variants });
    router.push('/products');
  };

  return (
    <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Add New Product</h1>
        <form onSubmit={handleSubmit}>
            <div className="grid gap-4 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Product Details</CardTitle>
                            <CardDescription>Fill in the details for the new product.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="product-name">Product Name</Label>
                                <Input id="product-name" placeholder="Enter product name" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="packing">Packing Details</Label>
                                <Input id="packing" placeholder="e.g., 180" type="number" required />
                            </div>
                            <div className="space-y-4">
                                <Label>Variants</Label>
                                {variants.map((variant, index) => (
                                    <div key={index} className="flex items-end gap-4">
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
                                        <div className="grid gap-2 flex-1">
                                             <Label htmlFor={`variant-mrp-${index}`} className="text-xs">MRP (₹)</Label>
                                            <Input
                                                id={`variant-mrp-${index}`}
                                                type="number"
                                                placeholder="e.g., 20.00"
                                                value={variant.mrp}
                                                onChange={(e) => handleVariantChange(index, 'mrp', e.target.value)}
                                                required
                                            />
                                        </div>
                                        <Button type="button" variant="destructive" size="icon" onClick={() => handleRemoveVariant(index)} disabled={variants.length === 1}>
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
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
                           <Button type="submit" className="w-full">Save Product</Button>
                           <Button variant="outline" className="w-full mt-2" onClick={() => router.push('/products')}>Cancel</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </form>
    </div>
  )
}
