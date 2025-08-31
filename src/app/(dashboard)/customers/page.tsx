
'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PlusCircle, File, MoreHorizontal } from "lucide-react"
import Link from "next/link"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useRouter } from "next/navigation";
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


const customers = [
  { id: 'choice-cnf-001', partyName: 'Global Logistics', type: 'C&F', contactPerson: 'Anjali Sharma', mobile: '9876543210', assignedTo: 'None', status: 'Active' },
  { id: 'choice-ss-001', partyName: 'National Distributors', type: 'Super Stockist', contactPerson: 'Rohan Verma', mobile: '8765432109', assignedTo: 'Global Logistics', status: 'Active' },
  { id: 'choice-dbr-001', partyName: 'City Wholesalers', type: 'Distributor', contactPerson: 'Priya Singh', mobile: '7654321098', assignedTo: 'National Distributors', status: 'Active' },
  { id: 'choice-ret-001', partyName: 'Corner Store', type: 'Retailer', contactPerson: 'Amit Patel', mobile: '6543210987', assignedTo: 'City Wholesalers', status: 'Active' },
  { id: 'choice-ret-002', partyName: 'Daily Needs', type: 'Retailer', contactPerson: 'Sneha Reddy', mobile: '5432109876', assignedTo: 'City Wholesalers', status: 'Inactive' },
  { id: 'choice-ss-002', partyName: 'Statewide Supplies', type: 'Super Stockist', contactPerson: 'Vikram Mehta', mobile: '4321098765', assignedTo: 'None', status: 'Active' },
  { id: 'choice-dbr-002', partyName: 'Regional Traders', type: 'Distributor', contactPerson: 'Meera Desai', mobile: '3210987654', assignedTo: 'Statewide Supplies', status: 'Active' },
];

const customerTypes = ['C&F', 'Super Stockist', 'Distributor', 'Retailer'];

export default function CustomersPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Customers</h1>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" className="h-8 gap-1">
            <File className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Export
            </span>
          </Button>
          <Button asChild size="sm" className="h-8 gap-1">
            <Link href="/customers/new">
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Add Customer
              </span>
            </Link>
          </Button>
        </div>
      </div>
      <Tabs defaultValue="all">
        <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            {customerTypes.map(type => (
                <TabsTrigger key={type} value={type}>{type}</TabsTrigger>
            ))}
        </TabsList>
        <TabsContent value="all">
            <CustomerTable customers={customers} />
        </TabsContent>
        {customerTypes.map(type => (
             <TabsContent key={type} value={type}>
                <CustomerTable customers={customers.filter(c => c.type === type)} />
            </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}

function CustomerTable({customers}: {customers: (typeof customers[0])[]}) {
    const router = useRouter();

    const handleRowClick = (customerId: string) => {
        router.push(`/customers/${customerId}`);
    };
    
    const handleDelete = (customerId: string, customerName: string) => {
        console.log(`Deactivating customer ${customerId}`);
        // Add logic to deactivate/delete customer
    }

    return (
         <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Party Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Contact Person</TableHead>
                    <TableHead>Mobile</TableHead>
                    <TableHead>Assigned To</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>
                        <span className="sr-only">Actions</span>
                    </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {customers.map((customer) => (
                <TableRow key={customer.id} onClick={() => handleRowClick(customer.id)} className="cursor-pointer">
                    <TableCell className="font-medium">{customer.partyName}</TableCell>
                    <TableCell>
                        <Badge variant="outline">{customer.type}</Badge>
                    </TableCell>
                    <TableCell>{customer.contactPerson}</TableCell>
                    <TableCell>{customer.mobile}</TableCell>
                    <TableCell>{customer.assignedTo}</TableCell>
                    <TableCell>
                      <Badge variant={customer.status === 'Active' ? 'secondary' : 'destructive'}>{customer.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button aria-haspopup="true" size="icon" variant="ghost" onClick={(e) => e.stopPropagation()}>
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onSelect={() => router.push(`/customers/${customer.id}`)}>Edit</DropdownMenuItem>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive">
                                    {customer.status === 'Active' ? 'Deactivate' : 'Delete'}
                                </DropdownMenuItem>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This action will {customer.status === 'Active' ? `deactivate ${customer.partyName}. You can reactivate them later.` : `permanently delete ${customer.partyName}. This cannot be undone.`}
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleDelete(customer.id, customer.partyName)}>
                                        {customer.status === 'Active' ? 'Deactivate' : 'Delete'}
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
