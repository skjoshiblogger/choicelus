
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState, useEffect } from "react"
import { useRouter } from 'next/navigation'


const customers = [
  { id: 'choice-cnf-001', name: 'Global Logistics', type: 'C&F' },
  { id: 'choice-ss-001', name: 'National Distributors', type: 'Super Stockist' },
  { id: 'choice-dbr-001', name: 'City Wholesalers', type: 'Distributor' },
  { id: 'choice-ss-002', name: 'Statewide Supplies', type: 'Super Stockist' },
];

const asms = [
    { id: 'USR001', name: 'Anjali Sharma' },
    // In a real app, you would fetch this list from your backend
];

export default function NewCustomerPage() {
  const [customerType, setCustomerType] = useState('');
  const [assignAsm, setAssignAsm] = useState(true);
  const [location, setLocation] = useState('');
  const [address, setAddress] = useState('');
  const router = useRouter();

  useEffect(() => {
    if (customerType === 'Retailer') {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    const mapsUrl = `https://www.google.com/maps?q=${latitude},${longitude}&z=18`;
                    setLocation(mapsUrl);
                    setAddress(mapsUrl);
                },
                (error) => {
                    console.error("Error getting location: ", error);
                    alert("Could not fetch location. Please ensure location services are enabled.");
                }
            );
        } else {
            alert("Geolocation is not supported by this browser.");
        }
    } else {
        setLocation('');
        setAddress('');
    }
  }, [customerType]);

  const getParentType = (type: string) => {
    switch (type) {
      case 'Retailer': return 'Distributor';
      case 'Distributor': return 'Super Stockist';
      case 'Super Stockist': return 'C&F';
      default: return '';
    }
  }
  
  const parentType = getParentType(customerType);
  const parentOptions = parentType ? customers.filter(c => c.type === parentType) : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically handle form submission, e.g., send data to an API
    console.log("Form submitted");
    router.push('/customers');
  };

  return (
    <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Add New Customer</h1>
        <form onSubmit={handleSubmit}>
            <div className="grid gap-4 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Customer Details</CardTitle>
                            <CardDescription>Fill in the details for the new customer.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="party-name">Party Name</Label>
                                <Input id="party-name" placeholder="Enter party name" required />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="contact-person">Contact Person Name</Label>
                                <Input id="contact-person" placeholder="Enter contact person's name" required/>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="mobile">Mobile Number</Label>
                                <Input id="mobile" type="tel" placeholder="Enter mobile number" required/>
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="customer-type">Customer Type</Label>
                                <Select onValueChange={setCustomerType} required>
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
                                    <Input id="gst-number" placeholder="Enter GST number" />
                                </div>
                            )}
                            {parentType && (
                                 <div className="space-y-2">
                                    <Label htmlFor="assigned-to">Assign to {parentType}</Label>
                                     <Select required={parentType !== 'C&F'}>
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
                             {customerType && customerType !== 'Retailer' && (
                                <>
                                    <div className="space-y-2 md:col-span-2">
                                        <Label htmlFor="assign-asm">Assign ASM</Label>
                                        <Select onValueChange={(value) => setAssignAsm(value === 'yes')} defaultValue="yes">
                                            <SelectTrigger>
                                                <SelectValue placeholder="Assign an ASM?" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="yes">Yes, assign ASM</SelectItem>
                                                <SelectItem value="no">No, add directly</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    {assignAsm && (
                                        <div className="space-y-2 md:col-span-2">
                                            <Label htmlFor="asm">Area Sales Manager (ASM)</Label>
                                            <Select required>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select an ASM" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {asms.map(asm => (
                                                        <SelectItem key={asm.id} value={asm.id}>{asm.name}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    )}
                                </>
                            )}
                            <div className="space-y-2 md:col-span-2">
                                <Label htmlFor="address">Address</Label>
                                <Textarea id="address" placeholder="Enter full address" required value={address} onChange={(e) => setAddress(e.target.value)} readOnly={customerType === 'Retailer'} />
                            </div>
                        </CardContent>
                    </Card>
                </div>
                <div className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Actions</CardTitle>
                        </CardHeader>
                        <CardContent>
                           <Button type="submit" className="w-full">Save Customer</Button>
                           <Button variant="outline" className="w-full mt-2" onClick={() => router.push('/customers')}>Cancel</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </form>
    </div>
  )
}
