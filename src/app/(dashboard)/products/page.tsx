import { ProductCard } from '@/components/products/product-card';
import { Button } from '@/components/ui/button';
import { File, ListFilter, PlusCircle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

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
    variants: ['50gm', '100gm', '200gm'],
    price: 10,
    status: 'Active',
    aiHint: 'spice powder'
  },
  {
    name: 'Garam Masala',
    description: 'Aromatic blend of ground spices for authentic Indian cuisine.',
    image: 'https://picsum.photos/400/300?random=8',
    variants: ['50gm', '100gm', '200gm'],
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

export default function ProductsPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Product Catalog</h1>
        <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-8 gap-1">
                  <ListFilter className="h-3.5 w-3.5" />
                  <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Filter
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Filter by</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem checked>
                  Active
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>
                  Upcoming
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>
                  Discontinued
                </DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button size="sm" variant="outline" className="h-8 gap-1">
              <File className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Export
              </span>
            </Button>
            <Button size="sm" className="h-8 gap-1">
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Add Product
              </span>
            </Button>
        </div>
      </div>
      <Tabs defaultValue="all">
          <TabsList className="grid w-full grid-cols-4 sm:w-auto sm:inline-flex">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="discontinued">Discontinued</TabsTrigger>
          </TabsList>
          <TabsContent value="all" className="mt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {products.map((product) => (
                      <ProductCard key={product.name} product={product} />
                  ))}
              </div>
          </TabsContent>
          <TabsContent value="active" className="mt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {products.filter(p => p.status === 'Active').map((product) => (
                      <ProductCard key={product.name} product={product} />
                  ))}
              </div>
          </TabsContent>
           <TabsContent value="upcoming" className="mt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {products.filter(p => p.status === 'Upcoming').map((product) => (
                      <ProductCard key={product.name} product={product} />
                  ))}
              </div>
          </TabsContent>
           <TabsContent value="discontinued" className="mt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {products.filter(p => p.status === 'Discontinued').map((product) => (
                      <ProductCard key={product.name} product={product} />
                  ))}
              </div>
          </TabsContent>
      </Tabs>
      
    </div>
  );
}
