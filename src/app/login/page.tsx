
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
                    <div className="flex items-center justify-center mb-4">
                       <svg
                          className="w-48 h-24"
                          viewBox="0 0 300 150"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <defs>
                            <linearGradient id="glossy" x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" style={{stopColor: 'white', stopOpacity: 0.5}} />
                              <stop offset="100%" style={{stopColor: 'white', stopOpacity: 0.1}} />
                            </linearGradient>
                          </defs>
                          <ellipse cx="150" cy="75" rx="140" ry="60" fill="#d9534f" />
                          <ellipse cx="150" cy="75" rx="140" ry="60" fill="url(#glossy)" />
                          <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle" fontFamily="Brush Script MT, Cursive" fontSize="60" fill="white" fontWeight="bold">
                            Choice<tspan fontSize="70" dy="-0.2em">+</tspan>
                          </text>
                          <text x="285" y="45" fontSize="15" fill="white">TM</text>
                        </svg>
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
