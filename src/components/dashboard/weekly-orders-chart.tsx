
"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"
import { Button } from "@/components/ui/button"
import { BarChart as BarChartIcon } from "lucide-react"

const data = [
  { day: "Mon", orders: 0 },
  { day: "Tue", orders: 1 },
  { day: "Wed", orders: 0 },
  { day: "Thu", orders: 1 },
  { day: "Fri", orders: 2 },
  { day: "Sat", orders: 1 },
  { day: "Sun", orders: 0 },
]

export function WeeklyOrdersChart() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Weekly Orders</CardTitle>
        <Button size="icon" variant="ghost">
            <BarChartIcon className="h-4 w-4 text-muted-foreground" />
        </Button>
      </CardHeader>
      <CardContent>
        <ChartContainer config={{
            orders: {
                label: "Orders",
                color: "hsl(var(--chart-1))",
            }
        }} className="h-[200px] w-full">
            <BarChart data={data} layout="vertical" margin={{ left: -20, right: 20 }}>
                <XAxis type="number" dataKey="orders" hide />
                <YAxis
                    dataKey="day"
                    type="category"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                />
                <Tooltip
                    cursor={{ fill: 'hsl(var(--muted))' }}
                    content={<ChartTooltipContent indicator="line" />}
                />
                <Bar dataKey="orders" radius={4} barSize={20} />
            </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
