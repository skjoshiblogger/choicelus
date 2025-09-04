
import { EditProductForm } from "@/components/products/edit-product-form";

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

export default function EditProductPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const product = products.find(p => p.id === id);

  if (!product) {
    return <div>Product not found</div>;
  }
  
  return <EditProductForm product={product} />;
}
