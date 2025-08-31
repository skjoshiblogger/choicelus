
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { useState } from "react"
import { useRouter, useParams } from 'next/navigation'

// Mock data - in a real app, you'd fetch this based on the ID
const customers = [
  { id: 'choice-cnf-001', partyName: 'Global Logistics', type: 'C&F', contactPerson: 'Anjali Sharma', mobile: '9876543210', assignedTo: 'None', status: 'Active', address: '123 Main St, Mumbai', gst: '27AAAAA0000A1Z5' },
  { id: 'choice-ss-001', partyName: 'National Distributors', type: 'Super Stockist', contactPerson: 'Rohan Verma', mobile: '8765432109', assignedTo: 'choice-cnf-001', status: 'Active', address: '456 MG Road, Delhi', gst: '07BBBBB0000B1Z6' },
  { id: 'choice-dbr-001', partyName: 'City Wholesalers', type: 'Distributor', contactPerson: 'Priya Singh', mobile: '7654321098', assignedTo: 'choice-ss-001', status: 'Active', address: '789 Park Ave, Bangalore', gst: '29CCCCC0000C1Z7' },
  { id: 'choice-ret-001', partyName: 'Corner Store', type: 'Retailer', contactPerson: 'Amit Patel', mobile: '6543210987', assignedTo: 'choice-dbr-001', status: 'Active', address: '321 Market St, Chennai' },
  { id: 'choice-ret-002', partyName: 'Daily Needs', type: 'Retailer', contactPerson: 'Sneha Reddy', mobile: '5432109876', assignedTo: 'choice-dbr-001', status: 'Inactive', address: '654 Local Square, Hyderabad' },
  { id: 'choice-ss-002', partyName: 'Statewide Supplies', type: 'Super Stockist', contactPerson: 'Vikram Mehta', mobile: '4321098765', assignedTo: 'None', status: 'Active', address: '987 Trade Center, Pune', gst: '27DDDDD0000D1Z8' },
  { id: 'choice-dbr-002', partyName: 'Regional Traders', type: 'Distributor', contactPerson: 'Meera Desai', mobile: '3210987654', assignedTo: 'choice-ss-002', status: 'Active', address: '159 Business Bay, Ahmedabad', gst: '24EEEEE0000E1Z9' },
];

const allCustomers = [
    { id: 'choice-cnf-001', name: 'Global Logistics', type: 'C&F' },
    { id: 'choice-ss-001', name: 'National Distributors', type: 'Super Stockist' },
    { id: 'choice-dbr-001', name: 'City Wholesalers', type: 'Distributor' },
    { id: 'choice-ss-002', name: 'Statewide Supplies', type: 'Super Stockist' },
    { id: 'choice-dbr-002', name: 'Regional Traders', type: 'Distributor' },
];

export default function EditCustomerPage() {
  const router = useRouter();
  const params = useParams();
  const { id } = params;
  const customer = customers.find(c => c.id === id);
  
  const [customerType, setCustomerType] = useState(customer?.type || '');
  const [isActive, setIsActive] = useState(customer?.status === 'Active');

  if (!customer) {
    return <div>Customer not found</div>;
  }

  const getParentType = (type: string) => {
    switch (type) {
      case 'Retailer': return 'Distributor';
      case 'Distributor': return 'Super Stockist';
      case 'Super Stockist': return 'C&F';
      default: return '';
    }
  }
  
  const parentType = getParentType(customerType);
  const parentOptions = parentType ? allCustomers.filter(c => c.type === parentType) : [];
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted for customer:", id);
    router.push('/customers');
  };

  return (
    <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Edit Customer</h1>
        <form onSubmit={handleSubmit}>
            <div className="grid gap-4 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Customer Details</CardTitle>
                            <CardDescription>Party ID: {customer.id}</CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="party-name">Party Name</Label>
                                <Input id="party-name" placeholder="Enter party name" defaultValue={customer.partyName} required />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="contact-person">Contact Person Name</Label>
                                <Input id="contact-person" placeholder="Enter contact person's name" defaultValue={customer.contactPerson} required/>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="mobile">Mobile Number</Label>
                                <Input id="mobile" type="tel" placeholder="Enter mobile number" defaultValue={customer.mobile} required/>
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="customer-type">Customer Type</Label>
                                <Select onValueChange={setCustomerType} defaultValue={customer.type} required>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select customer type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="C&F">C&F</SelectItem>
                                        <SelectItem value="Super Stockist">Super Stockist</SelectItem>
                                        <SelectItem value="Distributor">Distributor</SelectItem>
                                        <SelectItem value="Retailer">Retailer</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                             {customerType && customerType !== 'Retailer' && (
                                <div className="space-y-2">
                                    <Label htmlFor="gst-number">GST Number</Label>
                                    <Input id="gst-number" placeholder="Enter GST number" defaultValue={customer.gst}/>
                                </div>
                            )}
                            {parentType && (
                                 <div className="space-y-2">
                                    <Label htmlFor="assigned-to">Assign to {parentType}</Label>
                                     <Select defaultValue={customer.assignedTo} required={parentType !== 'C&F'}>
                                        <SelectTrigger>
                                            <SelectValue placeholder={`Select ${parentType}`} />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {customerType === 'Super Stockist' && <SelectItem value="None">None</SelectItem>}
                                            {parentOptions.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                            )}
                            <div className="space-y-2 md:col-span-2">
                                <Label htmlFor="address">Address</Label>
                                <Textarea id="address" placeholder="Enter full address" defaultValue={customer.address} required />
                            </div>
                        </CardContent>
                    </Card>
                </div>
                <div className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Status</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center space-x-2">
                                <Switch id="status-mode" checked={isActive} onCheckedChange={setIsActive} />
                                <Label htmlFor="status-mode">{isActive ? 'Active' : 'Inactive'}</Label>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Actions</CardTitle>
                        </CardHeader>
                        <CardContent>
                           <Button type="submit" className="w-full">Save Changes</Button>
                           <Button variant="outline" className="w-full mt-2" onClick={() => router.back()}>Cancel</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </form>
    </div>
  )
}
