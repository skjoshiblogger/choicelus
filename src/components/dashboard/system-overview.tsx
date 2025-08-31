import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ShoppingCart, DollarSign, Package } from "lucide-react"
import Link from "next/link";

const overviewData = [
  { title: "Total Orders", value: "5", icon: ShoppingCart, href: "/orders" },
  { title: "Total Revenue", value: "₹0.00", icon: DollarSign, href: "/reports" },
  { title: "Total Products", value: "65", icon: Package, href: "/products" },
]

export function SystemOverview() {
  return (
    <Card className="lg:col-span-3">
        <CardHeader>
            <CardTitle>System Overview</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-3 gap-4 text-center">
            {overviewData.map((item) => (
                <Link href={item.href} key={item.title} className="group">
                    <Card className="hover:bg-primary/10 transition-colors">
                        <CardContent className="p-6">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-2 group-hover:bg-primary/20 transition-colors">
                                <item.icon className="h-8 w-8 text-primary transition-transform group-hover:scale-110" />
                            </div>
                            <p className="text-2xl font-bold">{item.value}</p>
                            <p className="text-sm text-muted-foreground">{item.title}</p>
                        </CardContent>
                    </Card>
                </Link>
            ))}
      </CardContent>
    </Card>
  )
}
