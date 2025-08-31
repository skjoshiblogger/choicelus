
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock } from "lucide-react"

const topProductsData = [
  { name: 'Chat Masala', units: 200, sales: 0.00 },
  { name: 'Garam Masala', units: 430, sales: 0.00 },
  { name: 'Jeera Powder', units: 40, sales: 0.00 },
  { name: 'Kashmiri Mirch', units: 200, sales: 0.00 },
  { name: 'Meat Masala', units: 850, sales: 0.00 },
]

export function TopProducts() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Top Products</CardTitle>
        <Clock className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {topProductsData.map((product, index) => (
            <div key={product.name} className="flex items-center gap-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary font-bold">
                {index + 1}
              </div>
              <div className="flex-1">
                <p className="font-semibold">{product.name}</p>
                <p className="text-sm text-muted-foreground">{product.units} units • ₹{product.sales.toFixed(2)} sales</p>
              </div>
              <p className="font-semibold text-green-500">₹{product.sales.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
