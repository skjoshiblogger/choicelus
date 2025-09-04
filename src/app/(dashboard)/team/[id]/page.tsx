
'use client'

import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Mail, Phone, CalendarDays, UserCheck, ArrowLeft, Edit, Trash2, Users, Briefcase } from 'lucide-react';
import Link from 'next/link';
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

const allUsers = [
  {
    id: 'USR001',
    name: 'Anjali Sharma',
    role: 'ASM',
    email: 'anjali.sharma@example.com',
    mobile: '+91 98765 43210',
    joined: '2023-01-15',
    avatar: 'https://i.pravatar.cc/150?u=USR001',
    assignedTo: null,
  },
  {
    id: 'USR002',
    name: 'Rohan Verma',
    role: 'SO',
    email: 'rohan.verma@example.com',
    mobile: '+91 87654 32109',
    joined: '2023-02-20',
    avatar: 'https://i.pravatar.cc/150?u=USR002',
    assignedTo: 'USR001',
  },
  {
    id: 'USR003',
    name: 'Priya Singh',
    role: 'Salesman',
    email: 'priya.singh@example.com',
    mobile: '+91 76543 21098',
    joined: '2023-03-10',
    avatar: 'https://i.pravatar.cc/150?u=USR003',
    assignedTo: 'USR002',
  },
  {
    id: 'USR004',
    name: 'Amit Patel',
    role: 'Salesman',
    email: 'amit.patel@example.com',
    mobile: '+91 65432 10987',
    joined: '2023-03-12',
    avatar: 'https://i.pravatar.cc/150?u=USR004',
    assignedTo: 'USR005',
  },
    {
    id: 'USR005',
    name: 'Vikram Mehta',
    role: 'SO',
    email: 'vikram.mehta@example.com',
    mobile: '+91 43210 98765',
    joined: '2022-11-05',
    avatar: 'https://i.pravatar.cc/150?u=USR005',
    assignedTo: 'USR001',
  },
  {
    id: 'USR006',
    name: 'Meera Desai',
    role: 'Salesman',
    email: 'meera.desai@example.com',
    mobile: '+91 32109 87654',
    joined: '2024-01-02',
    avatar: 'https://i.pravatar.cc/150?u=USR006',
    assignedTo: 'USR002',
  },
  {
    id: 'USR007',
    name: 'Suresh Gupta',
    role: 'SO',
    email: 'suresh.gupta@example.com',
    mobile: '+91 98765 12345',
    joined: '2023-05-25',
    avatar: 'https://i.pravatar.cc/150?u=USR007',
    assignedTo: 'USR001',
  },
  {
    id: 'USR008',
    name: 'Kavita Iyer',
    role: 'Salesman',
    email: 'kavita.iyer@example.com',
    mobile: '+91 87654 54321',
    joined: '2023-06-01',
    avatar: 'https://i.pravatar.cc/150?u=USR008',
    assignedTo: 'USR007',
  },
  {
    id: 'USR009',
    name: 'Rajesh Kumar',
    role: 'Salesman',
    email: 'rajesh.kumar@example.com',
    mobile: '+91 76543 67890',
    joined: '2023-06-02',
    avatar: 'https://i.pravatar.cc/150?u=USR009',
    assignedTo: 'USR007',
  },
  {
    id: 'USR010',
    name: 'Nisha Agarwal',
    role: 'Salesman',
    email: 'nisha.agarwal@example.com',
    mobile: '+91 65432 09876',
    joined: '2023-04-18',
    avatar: 'https://i.pravatar.cc/150?u=USR010',
    assignedTo: 'USR005',
  },
  {
    id: 'CUST001',
    name: 'Global Logistics',
    role: 'C&F',
    email: 'contact@globallogistics.com',
    mobile: '+91 99988 77665',
    joined: '2024-07-30',
    avatar: 'https://i.pravatar.cc/150?u=CUST001',
    assignedTo: null,
  },
  {
    id: 'CUST002',
    name: 'National Distributors',
    role: 'Super Stockist',
    email: 'purchasing@nationaldist.com',
    mobile: '+91 88877 66554',
    joined: '2024-07-31',
    avatar: 'https://i.pravatar.cc/150?u=CUST002',
    assignedTo: null,
  },
  {
    id: 'CUST003',
    name: 'City Wholesalers',
    role: 'Distributor',
    email: 'orders@citywholesalers.net',
    mobile: '+91 77766 55443',
    joined: '2024-08-01',
    avatar: 'https://i.pravatar.cc/150?u=CUST003',
    assignedTo: null,
  }
];

export async function generateStaticParams() {
    return allUsers.map((user) => ({
        id: user.id,
    }))
}

const roleColors: {[key: string]: 'default' | 'secondary' | 'destructive' | 'outline' | null | undefined } = {
    'ASM': 'destructive',
    'SO': 'secondary',
    'Salesman': 'outline'
}

export default function UserDetailPage() {
    const router = useRouter();
    const params = useParams();
    const { id } = params;

    const user = allUsers.find(u => u.id === id);
    const manager = user?.assignedTo ? allUsers.find(u => u.id === user.assignedTo) : null;
    const teamMembers = allUsers.filter(u => u.assignedTo === id);
    
    const handleDelete = () => {
        console.log(`Deleting user ${id}`);
        router.push('/team');
    }

    if (!user) {
        return <div className="p-4">User not found.</div>
    }

    return (
        <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center">
                <Button variant="ghost" onClick={() => router.push('/team')}>
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Team
                </Button>
                <div className="flex gap-2">
                    <Button variant="outline"><Edit className="mr-2 h-4 w-4" /> Edit</Button>
                     <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="destructive"><Trash2 className="mr-2 h-4 w-4" /> Delete</Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete {user.name}'s account and all associated data.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={handleDelete}>Delete Account</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            </div>
            
            <div className="grid gap-6 md:grid-cols-3">
                <div className="md:col-span-1 space-y-6">
                    <Card>
                        <CardContent className="pt-6">
                             <div className="flex flex-col items-center gap-4 text-center">
                                <Avatar className="h-24 w-24 border-4 border-background shadow-md">
                                    <AvatarImage src={user.avatar} data-ai-hint="user avatar" />
                                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <h2 className="text-2xl font-bold">{user.name}</h2>
                                    <Badge variant={roleColors[user.role]}>{user.role}</Badge>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Contact Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                            <div className="flex items-center gap-3">
                                <Mail className="h-4 w-4 text-muted-foreground" />
                                <a href={`mailto:${user.email}`} className="hover:underline">{user.email}</a>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="h-4 w-4 text-muted-foreground" />
                                <span>{user.mobile}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CalendarDays className="h-4 w-4 text-muted-foreground" />
                                <span>Joined on {new Date(user.joined).toLocaleDateString()}</span>
                            </div>
                        </CardContent>
                    </Card>

                    {manager && (
                         <Card>
                            <CardHeader>
                                <CardTitle>Reporting Manager</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Link href={`/team/${manager.id}`} className="flex items-center gap-3 hover:bg-muted -m-3 p-3 rounded-lg">
                                    <Avatar className="h-10 w-10">
                                        <AvatarImage src={manager.avatar} data-ai-hint="user avatar" />
                                        <AvatarFallback>{manager.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-semibold">{manager.name}</p>
                                        <p className="text-xs text-muted-foreground">{manager.role}</p>
                                    </div>
                                </Link>
                            </CardContent>
                        </Card>
                    )}
                </div>

                <div className="md:col-span-2">
                    {teamMembers.length > 0 && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Team Members</CardTitle>
                                <CardDescription>Users managed by {user.name}.</CardDescription>
                            </CardHeader>
                            <CardContent className="grid gap-4 md:grid-cols-2">
                                {teamMembers.map(member => (
                                    <Link key={member.id} href={`/team/${member.id}`}>
                                        <Card className="hover:bg-muted/50 transition-colors">
                                            <CardHeader className="flex-row items-center gap-4 p-4">
                                                <Avatar className="h-12 w-12">
                                                    <AvatarImage src={member.avatar} data-ai-hint="user avatar" />
                                                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="font-semibold">{member.name}</p>
                                                    <Badge variant={roleColors[member.role]}>{member.role}</Badge>
                                                </div>
                                            </CardHeader>
                                        </Card>
                                    </Link>
                                ))}
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
}


    
