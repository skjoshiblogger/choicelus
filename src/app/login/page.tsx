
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
                    <div className="flex items-center gap-1 justify-center mb-4">
                       <svg
                          className="w-10 h-10"
                          viewBox="0 0 200 40"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <text x="0" y="30" fontFamily="Arial, sans-serif" fontSize="30" fontWeight="bold">
                            <tspan fill="#d9534f">Ch</tspan>
                            <tspan fill="#428bca">oi</tspan>
                            <tspan fill="#5cb85c">ce</tspan>
                            <tspan fill="#337ab7" fontSize="40" dy="-2">+</tspan>
                          </text>
                        </svg>
                        <h1 className="text-2xl font-bold text-foreground">Choice+</h1>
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
