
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
import { Briefcase } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function LoginPage() {
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock login logic, in a real app, you would validate credentials
        // and check user role and approval status.
        router.push('/');
    };

  return (
    <div className="flex items-center justify-center min-h-screen bg-muted/40">
        <form onSubmit={handleLogin}>
            <Card className="w-full max-w-sm">
                <CardHeader className="text-center">
                    <div className="flex items-center gap-3 justify-center mb-4">
                        <div className="p-2.5 rounded-lg bg-primary/20 text-primary">
                            <Briefcase className="w-6 h-6" />
                        </div>
                        <h1 className="text-2xl font-bold text-foreground">OrderFlow</h1>
                    </div>
                    <CardTitle className="text-2xl">Login</CardTitle>
                    <CardDescription>Enter your credentials to access your account.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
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
                    <Button type="submit" className="w-full">Sign in</Button>
                     <div className="text-center text-sm">
                        Don&apos;t have an account?{" "}
                        <Link href="/register" className="underline">
                            Register
                        </Link>
                    </div>
                </CardFooter>
            </Card>
        </form>
    </div>
  )
}
