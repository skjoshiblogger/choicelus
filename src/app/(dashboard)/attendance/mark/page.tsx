
'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from '@/components/ui/textarea';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle, Clock, MapPin } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

// Mock Data
const customers = {
  'C&F': [{ id: 'choice-cnf-001', name: 'Global Logistics' }],
  'Super Stockist': [{ id: 'choice-ss-001', name: 'National Distributors' }, { id: 'choice-ss-002', name: 'Statewide Supplies' }],
  'Distributor': [{ id: 'choice-dbr-001', name: 'City Wholesalers' }, { id: 'choice-dbr-002', name: 'Regional Traders' }],
};

const user = { role: 'ASM' }; // Mock user role. Can be 'ASM', 'SO', or 'Salesman'

export default function MarkAttendancePage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [visitType, setVisitType] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [marketDetails, setMarketDetails] = useState('');
  const [location, setLocation] = useState({ lat: null, lon: null, url: '', status: 'idle' });
  const [time, setTime] = useState({ start: null, end: null });

  useEffect(() => {
    if (step === 2) {
      setLocation(prev => ({ ...prev, status: 'fetching' }));
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            setLocation({
              lat: latitude,
              lon: longitude,
              url: `https://www.google.com/maps?q=${latitude},${longitude}&z=18`,
              status: 'success'
            });
            setTime(prev => ({ ...prev, start: new Date() }));
          },
          (error) => {
            console.error("Error getting location: ", error);
            setLocation(prev => ({ ...prev, status: 'error' }));
          }
        );
      } else {
        setLocation(prev => ({ ...prev, status: 'unsupported' }));
      }
    }
  }, [step]);
  
  const handleStartVisit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  }

  const handleCloseVisit = () => {
    setTime(prev => ({...prev, end: new Date()}));
    setStep(3);
    // Here you would typically submit the data to your backend
    console.log({
        user,
        visitType,
        selectedCustomer,
        marketDetails,
        location: location.url,
        startTime: time.start,
        endTime: new Date(),
    });
  };

  const renderRoleSpecificFields = () => {
    switch (user.role) {
      case 'ASM':
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="visit-type">Visit Type</Label>
              <Select onValueChange={setVisitType} required value={visitType}>
                <SelectTrigger id="visit-type"><SelectValue placeholder="Select visit type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="C&F">C&F</SelectItem>
                  <SelectItem value="Super Stockist">Super Stockist</SelectItem>
                  <SelectItem value="Distributor">Distributor</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {visitType && (
              <div className="space-y-2">
                <Label htmlFor="customer">Select Customer</Label>
                <Select onValueChange={setSelectedCustomer} required value={selectedCustomer}>
                    <SelectTrigger id="customer"><SelectValue placeholder={`Select ${visitType}`} /></SelectTrigger>
                    <SelectContent>
                        {customers[visitType as keyof typeof customers]?.map(c => <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>)}
                    </SelectContent>
                </Select>
              </div>
            )}
          </>
        );
      case 'SO':
      case 'Salesman':
        return (
            <>
                <div className="space-y-2">
                    <Label htmlFor="distributor">Select Distributor</Label>
                    <Select onValueChange={setSelectedCustomer} required value={selectedCustomer}>
                        <SelectTrigger id="distributor"><SelectValue placeholder="Select Distributor" /></SelectTrigger>
                        <SelectContent>
                            {customers['Distributor'].map(c => <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="market-details">Market Visit Details</Label>
                    <Textarea id="market-details" placeholder="Enter details about your market visit..." value={marketDetails} onChange={(e) => setMarketDetails(e.target.value)} required />
                </div>
            </>
        );
      default:
        return null;
    }
  };
  
  if (step === 3) {
    return (
        <div className="flex flex-col gap-4 items-center justify-center h-[calc(100vh-10rem)] text-center">
            <CheckCircle className="w-24 h-24 text-green-500" />
            <h1 className="text-4xl font-bold tracking-tight">Visit Closed</h1>
            <p className="text-muted-foreground max-w-md">Your visit with <strong>{selectedCustomer}</strong> has been successfully logged.</p>
             <div className="text-sm text-muted-foreground">
                <p>Start Time: {time.start?.toLocaleTimeString()}</p>
                <p>End Time: {time.end?.toLocaleTimeString()}</p>
             </div>
            <Button onClick={() => router.push('/attendance')}>Go to Attendance Dashboard</Button>
        </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
        <Button variant="ghost" onClick={() => router.back()} className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        <Card>
          <CardHeader>
            <CardTitle>{step === 1 ? "Mark Today's Attendance" : `Visit in Progress: ${selectedCustomer}`}</CardTitle>
            <CardDescription>{step === 1 ? "Fill in the details to start your workday or visit." : "Your location and start time have been logged."}</CardDescription>
          </CardHeader>
          <CardContent>
            {step === 1 ? (
                <form onSubmit={handleStartVisit} className="space-y-4">
                    {renderRoleSpecificFields()}
                    <Button type="submit" className="w-full" disabled={user.role === 'ASM' && !selectedCustomer}>
                        <Clock className="mr-2 h-4 w-4" /> Start Visit
                    </Button>
                </form>
            ) : (
                <div className="space-y-4">
                    {location.status === 'fetching' && <Alert><AlertTitle>Fetching location...</AlertTitle><AlertDescription>Please wait while we get your current location.</AlertDescription></Alert>}
                    {location.status === 'error' && <Alert variant="destructive"><AlertTitle>Location Error</AlertTitle><AlertDescription>Could not fetch location. Please enable location services in your browser and try again.</AlertDescription></Alert>}
                    {location.status === 'unsupported' && <Alert variant="destructive"><AlertTitle>Geolocation Not Supported</AlertTitle><AlertDescription>Your browser does not support geolocation.</AlertDescription></Alert>}

                    {location.status === 'success' && (
                        <Card className="bg-muted/50">
                            <CardContent className="pt-6 space-y-4">
                                <div className="flex items-center">
                                    <MapPin className="h-5 w-5 mr-3 text-primary"/>
                                    <div>
                                        <p className="font-semibold">Current Location</p>
                                        <a href={location.url} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline">View on map</a>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <Clock className="h-5 w-5 mr-3 text-primary"/>
                                    <div>
                                        <p className="font-semibold">Visit Started At</p>
                                        <p className="text-sm">{new Date().toLocaleDateString()}, {time.start?.toLocaleTimeString()}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                     <Button onClick={handleCloseVisit} className="w-full" size="lg" disabled={location.status !== 'success'}>
                        Close Visit
                    </Button>
                </div>
            )}
          </CardContent>
        </Card>
    </div>
  );
}
