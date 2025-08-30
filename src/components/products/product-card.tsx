import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Mail, MessageCircle } from 'lucide-react';

interface Product {
  name: string;
  description: string;
  image: string;
  variants: string[];
  price: number;
  status: 'Active' | 'Upcoming' | 'Discontinued';
  aiHint: string;
}

export function ProductCard({ product }: { product: Product }) {
  const statusVariant = {
    'Active': 'secondary',
    'Upcoming': 'default',
    'Discontinued': 'outline',
  }[product.status] as "secondary" | "default" | "outline";

  return (
    <Card className="flex flex-col">
      <CardHeader className="p-0">
        <div className="relative aspect-video w-full">
            <Image
                src={product.image}
                alt={product.name}
                fill
                className="rounded-t-lg object-cover"
                data-ai-hint={product.aiHint}
            />
        </div>
        <div className="p-6">
            <CardTitle>{product.name}</CardTitle>
            <CardDescription className="mt-2">{product.description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-6 pt-0">
        <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">${product.price.toFixed(2)}</span>
                <Badge variant={statusVariant}>{product.status}</Badge>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
                {product.variants.map((variant) => (
                <Badge key={variant} variant="outline">
                    {variant}
                </Badge>
                ))}
            </div>
        </div>
      </CardContent>
      <CardFooter className="flex gap-2 p-6 pt-0">
        <Button variant="outline" className="w-full">
            <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp
        </Button>
        <Button variant="outline" className="w-full">
            <Mail className="mr-2 h-4 w-4" /> Email
        </Button>
      </CardFooter>
    </Card>
  );
}
