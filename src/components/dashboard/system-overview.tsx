import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ShoppingCart, DollarSign, Package } from "lucide-react"

const overviewData = [
  { title: "Total Orders", value: "5", icon: ShoppingCart },
  { title: "Total Revenue", value: "₹0.00", icon: DollarSign },
  { title: "Total Products", value: "65", icon: Package },
]

export function SystemOverview() {
  return (
    <Card className="lg:col-span-3">
        <CardHeader>
            <CardTitle>System Overview</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-3 gap-4 text-center">
            {overviewData.map((item) => (
                <div key={item.title}>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-2">
                        <item.icon className="h-8 w-8 text-primary" />
                    </div>
                    <p className="text-2xl font-bold">{item.value}</p>
                    <p className="text-sm text-muted-foreground">{item.title}</p>
                </div>
            ))}
      </CardContent>
    </Card>
  )
}
