
'use client'

import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Mail, Phone, CalendarDays, ArrowLeft, Edit, Trash2 } from 'lucide-react';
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

type User = {
    id: string;
    name: string;
    role: string;
    email: string;
    mobile: string;
    joined: string;
    avatar: string;
    assignedTo: string | null;
}

const roleColors: {[key: string]: 'default' | 'secondary' | 'destructive' | 'outline' | null | undefined } = {
    'ASM': 'destructive',
    'SO': 'secondary',
    'Salesman': 'outline'
}

interface UserDetailClientProps {
    user: User;
    manager: User | null;
    teamMembers: User[];
}

export function UserDetailClient({ user, manager, teamMembers }: UserDetailClientProps) {
    const router = useRouter();
    
    const handleDelete = () => {
        console.log(`Deleting user ${user.id}`);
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
