
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

// Mock data, in a real app this would come from a user session and database
const currentUser = { id: 'USR001', name: 'Anjali Sharma', role: 'asm' }; // 'admin', 'asm', 'so'

const users = [
  { id: 'USR001', name: 'Anjali Sharma', role: 'ASM' },
  { id: 'USR002', name: 'Rohan Verma', role: 'SO', manager: 'USR001' },
  { id: 'USR003', name: 'Priya Singh', role: 'Salesman', manager: 'USR002' },
  { id: 'USR004', name: 'Amit Patel', role: 'Salesman', manager: 'USR005' },
  { id: 'USR005', name: 'Vikram Mehta', role: 'SO', manager: 'USR001' },
  { id: 'USR006', name: 'Meera Desai', role: 'Salesman', manager: 'USR002' },
];

const SOs = users.filter(u => u.role === 'SO');
const Salesmen = users.filter(u => u.role === 'Salesman');

export default function NewTaskPage() {
    const router = useRouter();
    const [assignee, setAssignee] = useState('');
    const [assigneeRole, setAssigneeRole] = useState('');
    const [selectedSO, setSelectedSO] = useState('');

    const assignableUsers = useMemo(() => {
        switch(currentUser.role) {
            case 'admin':
                if (assigneeRole === 'SO') {
                    return SOs;
                }
                if (assigneeRole === 'Salesman' && selectedSO) {
                    return Salesmen.filter(s => s.manager === selectedSO);
                }
                if (assigneeRole === 'Salesman' && !selectedSO) {
                     return Salesmen;
                }
                return users.filter(u => u.role !== 'admin');
            case 'asm':
                const mySOs = SOs.filter(so => so.manager === currentUser.id);
                if (assigneeRole === 'SO') {
                    return mySOs;
                }
                if (assigneeRole === 'Salesman' && selectedSO) {
                    return Salesmen.filter(s => s.manager === selectedSO);
                }
                if (assigneeRole === 'Salesman' && !selectedSO) {
                    const mySOIds = mySOs.map(so => so.id);
                    return Salesmen.filter(s => mySOIds.includes(s.manager!));
                }
                const mySOIds = mySOs.map(so => so.id);
                const mySalesmen = Salesmen.filter(s => mySOIds.includes(s.manager!));
                return [...mySOs, ...mySalesmen];
            case 'so':
                 return users.filter(u => u.role === 'Salesman' && u.manager === currentUser.id);
            default:
                return [];
        }
    }, [currentUser.role, assigneeRole, selectedSO]);


    const getTaskCategories = () => {
        if (currentUser.role === 'so') {
            return ["Payment", "Order", "Other"];
        }
        return ["Payment", "Order"];
    }

    const taskCategories = getTaskCategories();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission logic
        console.log("New Task Submitted");
        router.push('/tasks');
    };
    
    const handleAssigneeRoleChange = (role: string) => {
        setAssigneeRole(role);
        setSelectedSO('');
        setAssignee('');
    }

    return (
        <div className="flex flex-col gap-4 max-w-2xl mx-auto">
             <div>
                <Button variant="ghost" onClick={() => router.back()}>
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Tasks
                </Button>
            </div>
            <form onSubmit={handleSubmit}>
                <Card>
                    <CardHeader>
                        <CardTitle>Create New Task</CardTitle>
                        <CardDescription>Fill in the details to assign a new task.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                         <div className="space-y-2">
                            <Label htmlFor="task-title">Task Title</Label>
                            <Input id="task-title" placeholder="Enter a brief title for the task" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="task-description">Description</Label>
                            <Textarea id="task-description" placeholder="Provide more details about the task" />
                        </div>

                         {(currentUser.role === 'admin' || currentUser.role === 'asm') && (
                            <div className="space-y-2">
                                <Label htmlFor="assignee-role">Assignee Role</Label>
                                <Select onValueChange={handleAssigneeRoleChange} value={assigneeRole}>
                                    <SelectTrigger id="assignee-role"><SelectValue placeholder="Select a role to assign to" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="SO">SO (Sales Officer)</SelectItem>
                                        <SelectItem value="Salesman">Salesman</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        )}

                        {assigneeRole === 'Salesman' && (
                            <div className="space-y-2">
                                <Label htmlFor="select-so">Filter by SO</Label>
                                <Select onValueChange={setSelectedSO} value={selectedSO}>
                                    <SelectTrigger id="select-so"><SelectValue placeholder="Select an SO to see their salesmen" /></SelectTrigger>
                                    <SelectContent>
                                        {(currentUser.role === 'admin' ? SOs : SOs.filter(so => so.manager === currentUser.id)).map(so => (
                                             <SelectItem key={so.id} value={so.id}>{so.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        )}

                        <div className="grid md:grid-cols-2 gap-6">
                           <div className="space-y-2">
                                <Label htmlFor="assignee">Assign To</Label>
                                <Select onValueChange={setAssignee} value={assignee} required>
                                    <SelectTrigger><SelectValue placeholder="Select a user" /></SelectTrigger>
                                    <SelectContent>
                                        {assignableUsers.map(user => (
                                            <SelectItem key={user.id} value={user.id}>{user.name} ({user.role})</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                           </div>
                           <div className="space-y-2">
                                <Label htmlFor="priority">Priority</Label>
                                <Select defaultValue="Medium" required>
                                    <SelectTrigger><SelectValue placeholder="Set priority" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="High">High</SelectItem>
                                        <SelectItem value="Medium">Medium</SelectItem>
                                        <SelectItem value="Low">Low</SelectItem>
                                    </SelectContent>
                                </Select>
                           </div>
                            <div className="space-y-2">
                                <Label htmlFor="category">Category</Label>
                                <Select required>
                                    <SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger>
                                    <SelectContent>
                                        {taskCategories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="due-date">Due Date</Label>
                                <Input id="due-date" type="date" />
                            </div>
                        </div>
                         <Button type="submit" className="w-full">Create Task</Button>
                    </CardContent>
                </Card>
            </form>
        </div>
    );
}
