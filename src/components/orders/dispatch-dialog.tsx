
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Send } from "lucide-react";
import { type Order } from '@/app/(dashboard)/orders/page';

export function DispatchDialog({ order }: { order: Order }) {
    const isDispatchable = order.status.toLowerCase() === 'pending' && order.customerType !== 'Retailer';
    const [bags, setBags] = useState('');
    const [transport, setTransport] = useState('');

    const handleDispatch = () => {
        if (!bags || !transport) {
            alert("Please fill in all fields.");
            return;
        }
        console.log(`Dispatching order ${order.id} with ${bags} bags via ${transport}`);
        // Here you would update the order status in your backend
    }

    return (
         <Dialog>
            <DialogTrigger asChild>
                <Button className="w-full" variant="default" disabled={!isDispatchable}>
                    <Send className="mr-2 h-4 w-4" /> Mark Dispatched
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Dispatch Order: {order.id}</DialogTitle>
                    <DialogDescription>Enter the dispatch details for this order.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="total-bags">Total Bags</Label>
                        <Input id="total-bags" type="number" placeholder="Enter number of bags" value={bags} onChange={(e) => setBags(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="transport-name">Transport Name</Label>
                        <Input id="transport-name" placeholder="Enter name of transport" value={transport} onChange={(e) => setTransport(e.target.value)} />
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                    <Button onClick={handleDispatch}>Confirm Dispatch</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
