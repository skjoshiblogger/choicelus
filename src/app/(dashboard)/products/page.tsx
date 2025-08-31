
'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { File, PlusCircle, Box, ChevronDown } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { useState } from 'react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

const products = [
  {
    id: 'prod001',
    name: 'Aromatic Bliss Coffee Beans',
    packing: '40 pcs in a cartoon',
    variants: [
      { name: '250gm', prices: { cnf: 12.00, ss: 13.50, dist: 14.00, ret: 15.99 } },
      { name: '500gm', prices: { cnf: 22.00, ss: 24.00, dist: 26.00, ret: 28.99 } },
      { name: '1kg', prices: { cnf: 40.00, ss: 45.00, dist: 50.00, ret: 54.99 } }
    ],
  },
  {
    id: 'prod002',
    name: 'Sunrise Citrus Tea',
    packing: '100 pcs in a cartoon',
    variants: [
      { name: '50 bags', prices: { cnf: 6.00, ss: 7.00, dist: 7.50, ret: 8.49 } },
      { name: '100 bags', prices: { cnf: 11.00, ss: 12.50, dist: 14.00, ret: 15.49 } }
    ],
  },
  {
    id: 'prod007',
    name: 'Meat Masala',
    packing: '180 pcs in a cartoon',
    variants: [
        { name: '10 mrp - 50 gm', prices: { cnf: 7.00, ss: 8.00, dist: 9.00, ret: 10 } },
        { name: '100gm', prices: { cnf: 14.00, ss: 16.00, dist: 18.00, ret: 20 } }
    ],
  },
];

// Simplified role simulation
const currentUserRole = 'admin'; // 'admin', 'asm', 'so', 'retailer'

const getVisiblePriceTiers = (role: string) => {
    switch (role) {
        case 'admin':
        case 'asm':
            return ['cnf', 'ss', 'dist', 'ret'];
        case 'so':
            return ['dist', 'ret'];
        case 'retailer':
        default:
            return ['ret'];
    }
}

const tierLabels = {
    cnf: 'C&F',
    ss: 'Super Stockist',
    dist: 'Distributor',
    ret: 'Retailer'
}

export default function ProductsPage() {
  const router = useRouter();
  const [openCollapsible, setOpenCollapsible] = useState<string | null>(null);

  const handleRowClick = (productId: string) => {
    router.push(`/products/${productId}`);
  };

  const handleExportPDF = () => {
    alert("PDF export functionality is not yet implemented.");
  };

  const visibleTiers = getVisiblePriceTiers(currentUserRole);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Product Catalog</h1>
            <p className="text-muted-foreground">Manage your products, variants, and role-based pricing.</p>
        </div>
        <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" className="h-8 gap-1" onClick={handleExportPDF}>
              <File className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-rap">
                Export PDF
              </span>
            </Button>
            <Button asChild size="sm" className="h-8 gap-1">
              <Link href="/products/new">
                <PlusCircle className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                  Add Product
                </span>
              </Link>
            </Button>
        </div>
      </div>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-gradient-to-r from-primary to-blue-400 hover:bg-gradient-to-r hover:from-primary hover:to-blue-400">
                <TableHead className="text-primary-foreground rounded-tl-lg w-[350px]">Product Name</TableHead>
                <TableHead className="text-primary-foreground">Variants & Pricing</TableHead>
                <TableHead className="text-primary-foreground">Packing</TableHead>
                <TableHead className="text-primary-foreground rounded-tr-lg w-[100px] text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <Collapsible asChild key={product.id} open={openCollapsible === product.id} onOpenChange={() => setOpenCollapsible(openCollapsible === product.id ? null : product.id)}>
                    <React.Fragment>
                      <TableRow>
                          <TableCell className="font-medium">
                              <div className="flex items-center gap-3">
                                  <div className="p-2 rounded-md bg-muted">
                                  <Box className="w-5 h-5 text-muted-foreground" />
                                  </div>
                                  <div>
                                      <span onClick={() => handleRowClick(product.id)} className="cursor-pointer hover:underline font-semibold">
                                          {product.name}
                                      </span>
                                      <p className="text-xs text-muted-foreground">{product.id}</p>
                                  </div>
                              </div>
                          </TableCell>
                          <TableCell>
                              <CollapsibleTrigger asChild>
                                  <Button variant="ghost" size="sm" className="flex items-center gap-2">
                                      <span>Show {product.variants.length} variants</span>
                                      <ChevronDown className="h-4 w-4 transition-transform data-[state=open]:rotate-180" />
                                  </Button>
                              </CollapsibleTrigger>
                          </TableCell>
                          <TableCell>{product.packing}</TableCell>
                          <TableCell className="text-center">
                              <Button variant="outline" size="sm" onClick={() => handleRowClick(product.id)}>
                                  Edit
                              </Button>
                          </TableCell>
                      </TableRow>
                      <CollapsibleContent asChild>
                          <tr className="bg-muted/50">
                              <TableCell colSpan={4} className="p-0">
                                  <div className="p-4">
                                  <h4 className="font-semibold mb-2 ml-2">Available Variants</h4>
                                  <Table>
                                      <TableHeader>
                                          <TableRow>
                                              <TableHead>Variant</TableHead>
                                              {visibleTiers.map(tier => (
                                                  <TableHead key={tier} className="text-right">{tierLabels[tier as keyof typeof tierLabels]} Price</TableHead>
                                              ))}
                                          </TableRow>
                                      </TableHeader>
                                      <TableBody>
                                          {product.variants.map((variant) => (
                                              <TableRow key={variant.name}>
                                                  <TableCell>{variant.name}</TableCell>
                                                  {visibleTiers.map(tier => (
                                                      <TableCell key={tier} className="text-right font-mono">₹{variant.prices[tier as keyof typeof variant.prices].toFixed(2)}</TableCell>
                                                  ))}
                                              </TableRow>
                                          ))}
                                      </TableBody>
                                  </Table>
                                  </div>
                              </TableCell>
                          </tr>
                      </CollapsibleContent>
                    </React.Fragment>
                </Collapsible>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
