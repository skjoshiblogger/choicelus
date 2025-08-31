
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
  Upload,
  Trash2
} from 'lucide-react';
import Link from 'next/link';
import { WeeklyOrdersChart } from '@/components/dashboard/weekly-orders-chart';
import { TopProducts } from '@/components/dashboard/top-products';
import { SystemOverview } from '@/components/dashboard/system-overview';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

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
    
  const handleClearData = () => {
    // In a real app, this would trigger an API call to a secure endpoint
    console.log("Clearing all mock data...");
    alert("All mock data has been cleared. This is a simulation.");
    window.location.reload();
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-start">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">OrderFlow Admin Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, MD!</p>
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
        
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Data Management</CardTitle></CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
              <Link href="/distributors.csv" download>
                <Button variant="outline" className="w-full"><Upload className="mr-2"/> Download Distributor Template</Button>
              </Link>
               <label className="w-full">
                <div className="w-full inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 cursor-pointer">
                    <Upload className="mr-2"/> Upload Distributors
                </div>
                <input type="file" accept=".csv" className="hidden" />
              </label>
              <Link href="/products.csv" download>
                <Button variant="outline" className="w-full"><Upload className="mr-2"/> Download Product Template</Button>
              </Link>
               <label className="w-full">
                <div className="w-full inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 cursor-pointer">
                    <Upload className="mr-2"/> Upload Products
                </div>
                <input type="file" accept=".csv" className="hidden" />
              </label>
               <div className="col-span-2">
                 <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button variant="destructive" className="w-full">
                            <Trash2 className="mr-2 h-4 w-4" /> Clear All Mock Data
                        </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete all mock data from the application. This is a simulated action.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleClearData}>Continue</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
               </div>
          </CardContent>
        </Card>
         <Card className="lg:col-span-1">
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
