
'use client'

import {
  Card,
  CardContent,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PlusCircle, Search, Mail, Phone, CalendarDays, MoreVertical, Edit, Trash2, UserCheck } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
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
import { useState, useEffect, useMemo } from "react"
import Link from "next/link"

const users = [
  {
    id: 'USR001',
    name: 'Anjali Sharma',
    role: 'ASM',
    email: 'anjali.sharma@example.com',
    mobile: '+91 98765 43210',
    joined: '2023-01-15',
    avatar: 'https://picsum.photos/100?random=1',
    assignedTo: null,
  },
  {
    id: 'USR002',
    name: 'Rohan Verma',
    role: 'SO',
    email: 'rohan.verma@example.com',
    mobile: '+91 87654 32109',
    joined: '2023-02-20',
    avatar: 'https://picsum.photos/100?random=2',
    assignedTo: 'USR001',
  },
  {
    id: 'USR003',
    name: 'Priya Singh',
    role: 'Salesman',
    email: 'priya.singh@example.com',
    mobile: '+91 76543 21098',
    joined: '2023-03-10',
    avatar: 'https://picsum.photos/100?random=3',
    assignedTo: 'USR002',
  },
  {
    id: 'USR004',
    name: 'Amit Patel',
    role: 'Salesman',
    email: 'amit.patel@example.com',
    mobile: '+91 65432 10987',
    joined: '2023-03-12',
    avatar: 'https://picsum.photos/100?random=4',
    assignedTo: 'USR005',
  },
    {
    id: 'USR005',
    name: 'Vikram Mehta',
    role: 'SO',
    email: 'vikram.mehta@example.com',
    mobile: '+91 43210 98765',
    joined: '2022-11-05',
    avatar: 'https://picsum.photos/100?random=5',
    assignedTo: 'USR001',
  },
  {
    id: 'USR006',
    name: 'Meera Desai',
    role: 'Salesman',
    email: 'meera.desai@example.com',
    mobile: '+91 32109 87654',
    joined: '2024-01-02',
    avatar: 'https://picsum.photos/100?random=6',
    assignedTo: 'USR002',
  },
];

const roleColors: {[key: string]: 'default' | 'secondary' | 'destructive' | 'outline' | null | undefined } = {
    'ASM': 'destructive',
    'SO': 'secondary',
    'Salesman': 'outline'
}


export default function TeamPage() {
  const [open, setOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<(typeof users[0]) | null>(null)
  const [selectedRole, setSelectedRole] = useState('')

  useEffect(() => {
    if (selectedUser) {
      setSelectedRole(selectedUser.role);
    } else {
      setSelectedRole('');
    }
  }, [selectedUser]);

  const handleEdit = (user: typeof users[0]) => {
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
    setOpen(false)
    setSelectedUser(null)
  }
  
  const asms = users.filter(u => u.role === 'ASM');
  const sos = users.filter(u => u.role === 'SO');
  const userMap = useMemo(() => new Map(users.map(u => [u.id, u])), []);

  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
                <p className="text-muted-foreground">Manage your Area Sales Managers (ASMs), Sales Officers (SOs), and Salesmen here.</p>
            </div>
            <Button onClick={handleAddNew}>
                <PlusCircle className="mr-2 h-4 w-4" /> Add User
            </Button>
        </div>
        <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search users..." className="pl-10" />
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {users.map((user) => (
            <Card key={user.id} className="relative">
              <CardContent className="pt-6">
                <div className="absolute top-2 right-2">
                     <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                           <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleEdit(user)}>
                                <Edit className="mr-2 h-4 w-4" /> Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                                <Trash2 className="mr-2 h-4 w-4" /> Delete
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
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
          ))}
        </div>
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
                  </SelectContent>
                </Select>
              </div>
              
              {selectedRole === 'ASM' && (
                <div className="space-y-2">
                    <Label htmlFor="assign-admin">Assign to Admin</Label>
                    <Input id="assign-admin" value="Admin" readOnly disabled />
                </div>
              )}

              {selectedRole === 'SO' && (
                <div className="space-y-2">
                  <Label htmlFor="assign-asm">Assign to ASM</Label>
                  <Select defaultValue={selectedUser?.assignedTo} required>
                    <SelectTrigger id="assign-asm">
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
              
              {selectedRole === 'Salesman' && (
                <div className="space-y-2">
                  <Label htmlFor="assign-so">Assign to SO</Label>
                  <Select defaultValue={selectedUser?.assignedTo} required>
                    <SelectTrigger id="assign-so">
                      <SelectValue placeholder="Select an SO" />
                    </SelectTrigger>
                    <SelectContent>
                      {sos.map(so => (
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
