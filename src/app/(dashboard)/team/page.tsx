
'use client'

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PlusCircle, Search, Mail, Phone, CalendarDays, MoreVertical, Edit, Trash2, UserCheck, Users, Briefcase, CheckCircle, XCircle, Clock } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { useState, useEffect, useMemo } from "react"
import { useRouter } from 'next/navigation'
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription as AlertDialogDescriptionNew,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle as AlertDialogTitleNew,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

const users = [
  {
    id: 'USR001',
    name: 'Anjali Sharma',
    role: 'ASM',
    email: 'anjali.sharma@example.com',
    mobile: '+91 98765 43210',
    joined: '2023-01-15',
    avatar: 'https://i.pravatar.cc/150?u=USR001',
    assignedTo: null,
    status: 'Approved'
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
    status: 'Approved'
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
    status: 'Approved'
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
    status: 'Approved'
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
    status: 'Approved'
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
    status: 'Approved'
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
    status: 'Approved'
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
    status: 'Approved'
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
    status: 'Approved'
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
    status: 'Approved'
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
    status: 'Pending'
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
    status: 'Rejected'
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
    status: 'Approved'
  }
];

type User = typeof users[0];

const roleColors: {[key: string]: 'default' | 'secondary' | 'destructive' | 'outline' | null | undefined } = {
    'ASM': 'destructive',
    'SO': 'secondary',
    'Salesman': 'outline',
    'C&F': 'default',
    'Super Stockist': 'default',
    'Distributor': 'default'
}


export default function TeamPage() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [selectedRole, setSelectedRole] = useState('')
  const [searchTerm, setSearchTerm] = useState('');
  
  const pendingApprovals = useMemo(() => users.filter(u => u.status === 'Pending'), []);

  useEffect(() => {
    if (selectedUser) {
      setSelectedRole(selectedUser.role);
    } else {
      setSelectedRole('');
    }
  }, [selectedUser]);

  const handleEdit = (user: User) => {
    setSelectedUser(user)
    setOpen(true)
  }
  
  const handleAddNew = () => {
      setSelectedUser(null)
      setOpen(true)
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    // Add submission logic here
    console.log('Saving user...');
    setOpen(false)
    setSelectedUser(null)
  }
  
  const handleDelete = (userId: string) => {
    console.log('Deleting user:', userId);
    // Add deletion logic here
  }
  
  const allAsms = users.filter(u => u.role === 'ASM');
  const allSos = users.filter(u => u.role === 'SO');
  const allSalesmen = users.filter(u => u.role === 'Salesman');

  const filteredUsers = useMemo(() => {
    let filtered = users.filter(u => ['ASM', 'SO', 'Salesman'].includes(u.role) && u.status === 'Approved');
    if (!searchTerm) return filtered;
    return filtered.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [searchTerm]);


  const userHierarchy = useMemo(() => {
    const asms = filteredUsers.filter(u => u.role === 'ASM');
    const sos = filteredUsers.filter(u => u.role === 'SO');
    const salesmen = filteredUsers.filter(u => u.role === 'Salesman');

    return asms.map(asm => ({
      ...asm,
      team: sos.filter(so => so.assignedTo === asm.id).map(so => ({
        ...so,
        team: salesmen.filter(salesman => salesman.assignedTo === so.id)
      }))
    }));
  }, [filteredUsers]);


  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
                <p className="text-muted-foreground">Manage your team and customer accounts here.</p>
            </div>
            <Button onClick={handleAddNew}>
                <PlusCircle className="mr-2 h-4 w-4" /> Add User
            </Button>
        </div>
        
        {pendingApprovals.length > 0 && (
            <Alert>
              <AlertTitle className="flex items-center gap-2">
                <UserCheck className="h-5 w-5" />
                New Registration Requests
              </AlertTitle>
              <AlertDescription>
                You have {pendingApprovals.length} new user(s) waiting for approval.
                 <div className="mt-4 flex gap-4">
                    {pendingApprovals.map(user => (
                        <div key={user.id} className="p-3 rounded-lg border bg-background flex items-center justify-between w-full max-w-xs">
                           <div className="flex items-center gap-3">
                             <Avatar className="h-10 w-10">
                                <AvatarImage src={user.avatar} data-ai-hint="user avatar" />
                                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">{user.name}</p>
                                <p className="text-xs text-muted-foreground">{user.role}</p>
                            </div>
                           </div>
                           <div className="flex gap-1">
                             <Button size="icon" variant="ghost" className="h-8 w-8 text-green-600"><CheckCircle className="h-4 w-4" /></Button>
                             <Button size="icon" variant="ghost" className="h-8 w-8 text-red-600"><XCircle className="h-4 w-4" /></Button>
                           </div>
                        </div>
                    ))}
                 </div>
              </AlertDescription>
            </Alert>
        )}

        <div className="flex items-center justify-between gap-4">
            <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search users by name..." className="pl-10" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
            </div>
        </div>
        
        <Tabs defaultValue="all">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All Employees</TabsTrigger>
            <TabsTrigger value="asm">ASMs ({allAsms.length})</TabsTrigger>
            <TabsTrigger value="so">SOs ({allSos.length})</TabsTrigger>
            <TabsTrigger value="salesman">Salesmen ({allSalesmen.length})</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="mt-4">
            <TeamHierarchyView hierarchy={userHierarchy} onEdit={handleEdit} onView={(id) => router.push(`/team/${id}`)} onDelete={handleDelete} />
          </TabsContent>
          <TabsContent value="asm" className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {allAsms.map(user => <UserCard key={user.id} user={user} onEdit={handleEdit} onView={(id) => router.push(`/team/${id}`)} onDelete={handleDelete}/>)}
          </TabsContent>
          <TabsContent value="so" className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {allSos.map(user => <UserCard key={user.id} user={user} onEdit={handleEdit} onView={(id) => router.push(`/team/${id}`)} onDelete={handleDelete}/>)}
          </TabsContent>
          <TabsContent value="salesman" className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {allSalesmen.map(user => <UserCard key={user.id} user={user} onEdit={handleEdit} onView={(id) => router.push(`/team/${id}`)} onDelete={handleDelete}/>)}
          </TabsContent>
        </Tabs>
      </div>
      
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <form onSubmit={handleSave}>
            <DialogHeader>
              <DialogTitle>{selectedUser ? 'Edit User' : 'Add User'}</DialogTitle>
              <DialogDescription>
                {selectedUser ? 'Update the details for this user.' : 'Fill in the information to create a new user.'}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" defaultValue={selectedUser?.name} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue={selectedUser?.email} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="mobile">Mobile Number</Label>
                <Input id="mobile" type="tel" defaultValue={selectedUser?.mobile} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Select value={selectedRole} onValueChange={setSelectedRole} required>
                  <SelectTrigger id="role">
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ASM">Area Sales Manager (ASM)</SelectItem>
                    <SelectItem value="SO">Sales Officer (SO)</SelectItem>
                    <SelectItem value="Salesman">Salesman</SelectItem>
                    <SelectItem value="C&F">C&F</SelectItem>
                    <SelectItem value="Super Stockist">Super Stockist</SelectItem>
                    <SelectItem value="Distributor">Distributor</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              {selectedRole === 'SO' && (
                <div className="space-y-2">
                  <Label htmlFor="assign-asm">Assign to ASM</Label>
                  <Select defaultValue={selectedUser?.assignedTo} required>
                    <SelectTrigger id="assign-asm">
                      <SelectValue placeholder="Select an ASM" />
                    </SelectTrigger>
                    <SelectContent>
                      {allAsms.map(asm => (
                        <SelectItem key={asm.id} value={asm.id}>{asm.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
              
              {selectedRole === 'Salesman' && (
                <div className="space-y-2">
                  <Label htmlFor="assign-so">Assign to SO</Label>
                  <Select defaultValue={selectedUser?.assignedTo} required>
                    <SelectTrigger id="assign-so">
                      <SelectValue placeholder="Select an SO" />
                    </SelectTrigger>
                    <SelectContent>
                      {allSos.map(so => (
                        <SelectItem key={so.id} value={so.id}>{so.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required={!selectedUser} placeholder={selectedUser ? 'Leave blank to keep current password' : 'Enter password'} />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit">{selectedUser ? 'Save Changes' : 'Add User'}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

function TeamHierarchyView({ hierarchy, onEdit, onView, onDelete }: { hierarchy: any[], onEdit: (user: User) => void, onView: (id: string) => void, onDelete: (userId: string) => void }) {
    if (hierarchy.length === 0) {
        return <div className="text-center text-muted-foreground py-10">No users found for the current search term.</div>
    }
    return (
        <div className="space-y-6">
            {hierarchy.map(asm => (
                <Card key={asm.id} className="overflow-hidden">
                    <CardHeader onClick={() => onView(asm.id)} className="bg-muted/50 p-4 flex-row items-center justify-between cursor-pointer hover:bg-muted">
                         <div className="flex items-center gap-4">
                            <Avatar className="h-12 w-12 border-2 border-white">
                                <AvatarImage src={asm.avatar} data-ai-hint="user avatar" />
                                <AvatarFallback>{asm.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <h3 className="text-lg font-semibold">{asm.name}</h3>
                                <Badge variant={roleColors[asm.role]}>{asm.role}</Badge>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                             <div className="text-right">
                                <p className="text-sm font-medium flex items-center gap-2"><Users className="h-4 w-4 text-muted-foreground" /> {asm.team.length} SO(s)</p>
                                <p className="text-sm font-medium flex items-center gap-2"><Briefcase className="h-4 w-4 text-muted-foreground" /> {asm.team.reduce((acc: number, so: any) => acc + so.team.length, 0)} Salesmen</p>
                            </div>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                                    <MoreVertical className="h-4 w-4" />
                                </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
                                    <DropdownMenuItem onClick={() => onEdit(asm)}>
                                        <Edit className="mr-2 h-4 w-4" /> Edit
                                    </DropdownMenuItem>
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive">
                                                <Trash2 className="mr-2 h-4 w-4" /> Delete
                                            </DropdownMenuItem>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitleNew>Are you absolutely sure?</AlertDialogTitleNew>
                                                <AlertDialogDescriptionNew>
                                                    This action cannot be undone. This will permanently delete {asm.name}'s account.
                                                </AlertDialogDescriptionNew>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => onDelete(asm.id)}>Delete</AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </CardHeader>
                    <CardContent className="p-4 space-y-4">
                        {asm.team.length > 0 ? asm.team.map((so: any) => (
                            <Card key={so.id} className="bg-background">
                                <CardHeader onClick={() => onView(so.id)} className="p-3 flex-row items-center justify-between cursor-pointer hover:bg-muted/50">
                                    <div className="flex items-center gap-3">
                                        <Avatar className="h-10 w-10">
                                            <AvatarImage src={so.avatar} data-ai-hint="user avatar" />
                                            <AvatarFallback>{so.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <h4 className="font-semibold">{so.name}</h4>
                                            <Badge variant={roleColors[so.role]}>{so.role}</Badge>
                                        </div>
                                    </div>
                                     <div className="flex items-center gap-2">
                                        <p className="text-sm font-medium flex items-center gap-2"><Briefcase className="h-4 w-4 text-muted-foreground" /> {so.team.length} Salesmen</p>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                                                <MoreVertical className="h-4 w-4" />
                                            </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
                                                <DropdownMenuItem onClick={() => onEdit(so)}>
                                                    <Edit className="mr-2 h-4 w-4" /> Edit
                                                </DropdownMenuItem>
                                                 <AlertDialog>
                                                    <AlertDialogTrigger asChild>
                                                        <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive">
                                                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                                                        </DropdownMenuItem>
                                                    </AlertDialogTrigger>
                                                    <AlertDialogContent>
                                                        <AlertDialogHeader>
                                                            <AlertDialogTitleNew>Are you absolutely sure?</AlertDialogTitleNew>
                                                            <AlertDialogDescriptionNew>
                                                                This action cannot be undone. This will permanently delete {so.name}'s account.
                                                            </AlertDialogDescriptionNew>
                                                        </AlertDialogHeader>
                                                        <AlertDialogFooter>
                                                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                            <AlertDialogAction onClick={() => onDelete(so.id)}>Delete</AlertDialogAction>
                                                        </AlertDialogFooter>
                                                    </AlertDialogContent>
                                                </AlertDialog>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                     </div>
                                </CardHeader>
                                {so.team.length > 0 && (
                                    <CardContent className="p-3 pt-0 pl-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                        {so.team.map((salesman: User) => (
                                            <div key={salesman.id} onClick={() => onView(salesman.id)} className="flex items-center gap-3 p-2 rounded-md border cursor-pointer hover:bg-muted/50">
                                                 <Avatar className="h-8 w-8">
                                                    <AvatarImage src={salesman.avatar} data-ai-hint="user avatar" />
                                                    <AvatarFallback>{salesman.name.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="text-sm font-semibold">{salesman.name}</p>
                                                    <p className="text-xs text-muted-foreground">{salesman.role}</p>
                                                </div>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="icon" className="h-7 w-7 ml-auto" onClick={(e) => e.stopPropagation()}>
                                                        <MoreVertical className="h-4 w-4" />
                                                    </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
                                                        <DropdownMenuItem onClick={() => onEdit(salesman)}>
                                                            <Edit className="mr-2 h-4 w-4" /> Edit
                                                        </DropdownMenuItem>
                                                         <AlertDialog>
                                                            <AlertDialogTrigger asChild>
                                                                <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive">
                                                                    <Trash2 className="mr-2 h-4 w-4" /> Delete
                                                                </DropdownMenuItem>
                                                            </AlertDialogTrigger>
                                                            <AlertDialogContent>
                                                                <AlertDialogHeader>
                                                                    <AlertDialogTitleNew>Are you absolutely sure?</AlertDialogTitleNew>
                                                                    <AlertDialogDescriptionNew>
                                                                        This action cannot be undone. This will permanently delete {salesman.name}'s account.
                                                                    </AlertDialogDescriptionNew>
                                                                </AlertDialogHeader>
                                                                <AlertDialogFooter>
                                                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                                    <AlertDialogAction onClick={() => onDelete(salesman.id)}>Delete</AlertDialogAction>
                                                                </AlertDialogFooter>
                                                            </AlertDialogContent>
                                                        </AlertDialog>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </div>
                                        ))}
                                    </CardContent>
                                )}
                            </Card>
                        )) : <p className="text-sm text-muted-foreground p-4 text-center">No Sales Officers assigned to this ASM.</p>}
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}

function UserCard({ user, onEdit, onView, onDelete }: { user: User, onEdit: (user: User) => void, onView: (id: string) => void, onDelete: (userId: string) => void }) {
    const userMap = useMemo(() => new Map(users.map(u => [u.id, u])), []);
    const getStatusVariant = (status: string) => {
        switch (status) {
            case 'Approved': return 'secondary';
            case 'Pending': return 'default';
            case 'Rejected': return 'destructive';
            default: return 'outline';
        }
    }
    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'Approved': return <CheckCircle className="h-4 w-4 text-green-500" />;
            case 'Pending': return <Clock className="h-4 w-4 text-yellow-500" />;
            case 'Rejected': return <XCircle className="h-4 w-4 text-red-500" />;
            default: return null;
        }
    }
    
    return (
        <Card key={user.id} className="relative cursor-pointer hover:bg-muted/50" onClick={() => onView(user.id)}>
            <CardHeader className="flex-row items-center justify-between">
                <Badge variant={getStatusVariant(user.status)}>
                    {getStatusIcon(user.status)}
                    <span className="ml-1">{user.status}</span>
                </Badge>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                        <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
                         <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => onView(user.id)}>View Details</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onEdit(user)}>
                            <Edit className="mr-2 h-4 w-4" /> Edit
                        </DropdownMenuItem>
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive">
                                    <Trash2 className="mr-2 h-4 w-4" /> Delete
                                </DropdownMenuItem>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitleNew>Are you absolutely sure?</AlertDialogTitleNew>
                                    <AlertDialogDescriptionNew>
                                        This action cannot be undone. This will permanently delete {user.name}'s account.
                                    </AlertDialogDescriptionNew>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => onDelete(user.id)}>Delete</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                        <DropdownMenuSeparator />
                        <DropdownMenuLabel>Change Status</DropdownMenuLabel>
                        <DropdownMenuItem>Approve</DropdownMenuItem>
                        <DropdownMenuItem>Reject</DropdownMenuItem>
                        <DropdownMenuItem>Set to Pending</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col items-center gap-4 text-center">
                    <Avatar className="h-20 w-20">
                        <AvatarImage src={user.avatar} data-ai-hint="user avatar" />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <h3 className="text-lg font-semibold">{user.name}</h3>
                        <Badge variant={roleColors[user.role]}>{user.role}</Badge>
                    </div>
                </div>
                <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{user.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{user.mobile}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                    <CalendarDays className="h-4 w-4 text-muted-foreground" />
                    <span>Joined on {new Date(user.joined).toLocaleDateString()}</span>
                </div>
                {user.assignedTo && userMap.has(user.assignedTo) && (
                    <div className="flex items-center gap-3 text-sm pt-2 border-t border-dashed">
                        <UserCheck className="h-4 w-4 text-muted-foreground" />
                        <span>Assigned to <span className="font-semibold">{userMap.get(user.assignedTo)?.name}</span></span>
                    </div>
                )}
                </div>
            </CardContent>
        </Card>
    );
}


    

    