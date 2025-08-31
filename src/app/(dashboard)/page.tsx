
'use client'

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Users,
  Package,
  ShoppingCart,
  DollarSign,
  UserPlus,
  Box,
  AreaChart,
  Building,
  CheckCircle2,
  Clock,
  UserCircle,
  BarChart,
} from 'lucide-react';
import Link from 'next/link';
import { WeeklyOrdersChart } from '@/components/dashboard/weekly-orders-chart';
import { TopProducts } from '@/components/dashboard/top-products';
import { SystemOverview } from '@/components/dashboard/system-overview';


const kpiData = [
    { title: 'Total Sales', value: '₹125,430', icon: DollarSign, color: 'text-green-500', href: '/reports' },
    { title: 'Active Orders', value: '234', icon: ShoppingCart, color: 'text-blue-500', href: '/orders' },
    { title: 'Total Users', value: '45', icon: Users, color: 'text-purple-500', href: '/team' },
    { title: 'Products', value: '128', icon: Package, color: 'text-orange-500', href: '/products' },
];

const recentActivity = [
    { text: 'New order #ORD005 placed', subtext: 'John Sales', time: '5 min ago', icon: CheckCircle2, iconColor: 'text-green-500', href: '/orders/ORD005' },
    { text: 'Payment received from North Distributor', subtext: '₹15,000 received', time: '15 min ago', icon: CheckCircle2, iconColor: 'text-green-500', href: '/reports' },
    { text: 'Order #ORD004 dispatched', subtext: 'To Retailer Store 1', time: '1 hour ago', icon: Clock, iconColor: 'text-blue-500', href: '/orders/ORD004' },
    { text: 'New user registered', subtext: 'Jane Retailer', time: '2 hours ago', icon: UserCircle, iconColor: 'text-blue-500', href: '/team' },
];

const quickActions = [
    { text: 'Add User', icon: UserPlus, href: '/team' },
    { text: 'Add Product', icon: Box, href: '/products/new' },
    { text: 'Add Customer', icon: Building, href: '/customers/new' },
    { text: 'View Reports', icon: BarChart, href: '/reports' },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-start">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">OrderFlow Admin Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, Admin User!</p>
        </div>
        <Button variant="outline" className="hidden sm:flex">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi) => (
            <Link href={kpi.href} key={kpi.title}>
              <Card className="hover:bg-muted/50 cursor-pointer transition-colors">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
                      <kpi.icon className={`h-5 w-5 ${kpi.color}`} />
                  </CardHeader>
                  <CardContent>
                      <div className="text-2xl font-bold">{kpi.value}</div>
                  </CardContent>
              </Card>
            </Link>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
                {recentActivity.map((activity, index) => (
                    <Link href={activity.href} key={index} className="flex items-center gap-4 hover:bg-muted/50 -m-3 p-3 rounded-lg cursor-pointer transition-colors">
                        <div className={`p-2 bg-muted rounded-full ${activity.iconColor}`}>
                           <activity.icon className="h-5 w-5 text-current" />
                        </div>
                        <div className="flex-1">
                            <p className="font-medium">{activity.text}</p>
                            <p className="text-sm text-muted-foreground">{activity.subtext}</p>
                        </div>
                        <p className="text-sm text-muted-foreground">{activity.time}</p>
                    </Link>
                ))}
            </div>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            {quickActions.map((action) => (
                <Link href={action.href} key={action.text}>
                    <Card className="flex flex-col items-center justify-center p-4 h-full hover:bg-primary/10 cursor-pointer transition-colors group">
                        <action.icon className="h-8 w-8 mb-2 text-primary transition-transform group-hover:scale-110" />
                        <p className="text-sm font-medium text-center">{action.text}</p>
                    </Card>
                </Link>
            ))}
          </CardContent>
        </Card>
      </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WeeklyOrdersChart />
        <TopProducts />
      </div>
      
      <div className="grid grid-cols-1">
        <SystemOverview />
      </div>

    </div>
  );
}
