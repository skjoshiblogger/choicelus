
'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { File, PlusCircle } from 'lucide-react';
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

const products = [
  {
    id: 'prod001',
    name: 'Aromatic Bliss Coffee Beans',
    packing: '40 pcs in a cartoon',
    variants: [
      { name: '250gm', mrp: 15.99 },
      { name: '500gm', mrp: 28.99 },
      { name: '1kg', mrp: 54.99 }
    ],
  },
  {
    id: 'prod002',
    name: 'Sunrise Citrus Tea',
    packing: '100 pcs in a cartoon',
    variants: [
      { name: '50 bags', mrp: 8.49 },
      { name: '100 bags', mrp: 15.49 }
    ],
  },
  {
    id: 'prod003',
    name: 'Organic Honey',
    packing: '50 pcs in a cartoon',
    variants: [
        { name: '250gm', mrp: 12.00 },
        { name: '500gm', mrp: 22.00 }
    ],
  },
  {
    id: 'prod004',
    name: 'Spicy Chili Oil',
    packing: '120 pcs in a cartoon',
    variants: [
        { name: '150ml', mrp: 9.99 }
    ],
  },
  {
    id: 'prod005',
    name: 'Gourmet Pasta',
    packing: '30 pcs in a cartoon',
    variants: [
        { name: '500gm', mrp: 6.50 }
    ],
  },
  {
    id: 'prod006',
    name: 'Extra Virgin Olive Oil',
    packing: '20 pcs in a cartoon',
    variants: [
        { name: '500ml', mrp: 18.25 },
        { name: '750ml', mrp: 25.50 }
    ],
  },
  {
    id: 'prod007',
    name: 'Meat Masala',
    packing: '180 pcs in a cartoon',
    variants: [
        { name: '10 mrp - 50 gm', mrp: 10 },
        { name: '100gm', mrp: 20 }
    ],
  },
  {
    id: 'prod008',
    name: 'Garam Masala',
    packing: '180 pcs in a cartoon',
    variants: [
        { name: '10 mrp - 50 gm', mrp: 10 },
        { name: '100gm', mrp: 20 }
    ],
  },
  {
    id: 'prod009',
    name: 'Shambhar Masala',
    packing: '150 pcs in a cartoon',
    variants: [
        { name: '100gm', mrp: 12 }
    ],
  },
];

export default function ProductsPage() {
  const router = useRouter();

  const handleRowClick = (productId: string) => {
    router.push(`/products/${productId}`);
  };

  const handleExportPDF = () => {
    // Placeholder for PDF export functionality
    console.log("Exporting to PDF...");
    alert("PDF export functionality is not yet implemented.");
  };

  const handleExportExcel = () => {
    // Placeholder for Excel export functionality
    console.log("Exporting to Excel...");
    alert("Excel export functionality is not yet implemented.");
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Product Catalog</h1>
        <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" className="h-8 gap-1" onClick={handleExportPDF}>
              <File className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Export to PDF
              </span>
            </Button>
            <Button size="sm" variant="outline" className="h-8 gap-1" onClick={handleExportExcel}>
              <File className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Export to Excel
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
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product Name</TableHead>
              <TableHead>Variants</TableHead>
              <TableHead>Packing</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="font-medium">
                    <span onClick={() => handleRowClick(product.id)} className="cursor-pointer hover:underline">
                        {product.name}
                    </span>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((variant) => (
                      <Badge key={variant.name} variant="outline">
                        {variant.name} - ₹{typeof variant.mrp === 'number' ? variant.mrp.toFixed(2) : variant.mrp}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell>{product.packing.split(' ')[0]}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
