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
import { PlusCircle, File } from "lucide-react"
import Link from "next/link"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

const customers = [
  { id: 'CNF001', partyName: 'Global Logistics', type: 'C&F', contactPerson: 'Anjali Sharma', mobile: '9876543210', assignedTo: 'None' },
  { id: 'SS001', partyName: 'National Distributors', type: 'Super Stockist', contactPerson: 'Rohan Verma', mobile: '8765432109', assignedTo: 'Global Logistics' },
  { id: 'DIST001', partyName: 'City Wholesalers', type: 'Distributor', contactPerson: 'Priya Singh', mobile: '7654321098', assignedTo: 'National Distributors' },
  { id: 'RET001', partyName: 'Corner Store', type: 'Retailer', contactPerson: 'Amit Patel', mobile: '6543210987', assignedTo: 'City Wholesalers' },
  { id: 'RET002', partyName: 'Daily Needs', type: 'Retailer', contactPerson: 'Sneha Reddy', mobile: '5432109876', assignedTo: 'City Wholesalers' },
  { id: 'SS002', partyName: 'Statewide Supplies', type: 'Super Stockist', contactPerson: 'Vikram Mehta', mobile: '4321098765', assignedTo: 'None' },
  { id: 'DIST002', partyName: 'Regional Traders', type: 'Distributor', contactPerson: 'Meera Desai', mobile: '3210987654', assignedTo: 'Statewide Supplies' },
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

function CustomerTable({customers}: {customers: typeof customers}) {
    return (
         <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Party Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Contact Person</TableHead>
                <TableHead>Mobile</TableHead>
                <TableHead>Assigned To</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {customers.map((customer) => (
                <TableRow key={customer.id}>
                    <TableCell className="font-medium">{customer.partyName}</TableCell>
                    <TableCell>
                        <Badge variant="outline">{customer.type}</Badge>
                    </TableCell>
                    <TableCell>{customer.contactPerson}</TableCell>
                    <TableCell>{customer.mobile}</TableCell>
                    <TableCell>{customer.assignedTo}</TableCell>
                </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
