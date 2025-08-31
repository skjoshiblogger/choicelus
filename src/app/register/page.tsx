
'use client'

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Briefcase } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function RegisterPage() {
    const router = useRouter();

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, this would trigger the registration flow:
        // 1. Save user to the database with 'pending' status.
        // 2. Generate a unique code.
        // 3. Send an email with the code.
        // 4. Notify admin.
        alert("Registration request sent! Please wait for admin approval.");
        router.push('/login');
    }

  return (
    <div className="flex items-center justify-center min-h-screen bg-muted/40 py-12">
      <form onSubmit={handleRegister}>
        <Card className="w-full max-w-lg">
            <CardHeader className="text-center">
                 <div className="flex items-center gap-3 justify-center mb-4">
                    <div className="p-2.5 rounded-lg bg-primary/20 text-primary">
                        <Briefcase className="w-6 h-6" />
                    </div>
                    <h1 className="text-2xl font-bold text-foreground">OrderFlow</h1>
                </div>
                <CardTitle className="text-2xl">Create an Account</CardTitle>
                <CardDescription>
                    Register as a C&F, Super Stockist, or Distributor to manage your orders.
                </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
                <div className="space-y-2 col-span-2">
                    <Label htmlFor="party-name">Party Name</Label>
                    <Input id="party-name" placeholder="Your company name" required />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="contact-person">Contact Person</Label>
                    <Input id="contact-person" placeholder="John Doe" required />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="mobile">Mobile Number</Label>
                    <Input id="mobile" type="tel" required />
                </div>
                <div className="space-y-2 col-span-2">
                    <Label htmlFor="address">Full Address</Label>
                    <Input id="address" placeholder="123 Main St, City, State" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="role">Registering As</Label>
                    <Select required>
                        <SelectTrigger id="role">
                            <SelectValue placeholder="Select a role" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="C&F">C&F</SelectItem>
                            <SelectItem value="Super Stockist">Super Stockist</SelectItem>
                            <SelectItem value="Distributor">Distributor</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="gst-number">GST Number</Label>
                    <Input id="gst-number" placeholder="Your GSTIN" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="m@example.com" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" required />
                </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
                <Button type="submit" className="w-full">Register</Button>
                 <div className="text-center text-sm">
                    Already have an account?{" "}
                    <Link href="/login" className="underline">
                        Sign in
                    </Link>
                </div>
            </CardFooter>
        </Card>
      </form>
    </div>
  )
}
