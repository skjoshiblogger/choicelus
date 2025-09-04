
'use client';
    
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Chat } from "@/components/tasks/chat";
import { useParams, useRouter } from "next/navigation";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { ArrowLeft } from "lucide-react";

const tasks = [
    { id: '1', title: "Follow up with Distributor ABC", status: "In Progress", priority: "High", assignee: "Rohan Verma", createdBy: 'Anjali Sharma', category: "Order" },
    { id: '2', title: "Collect payment from Retailer XYZ", status: "Open", priority: "Medium", assignee: "Priya Singh", createdBy: 'Rohan Verma', category: "Payment" },
    { id: '3', title: "Restock Product X", status: "Completed", priority: "Low", assignee: "Anjali Sharma", createdBy: 'MD', category: "General" },
];

export async function generateStaticParams() {
    return tasks.map((task) => ({
        id: task.id,
    }))
}

// Assume the logged in user is the creator for this task for demo purposes
const loggedInUser = 'Anjali Sharma';

export default function TaskDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { id } = params;

  const task = tasks.find(t => t.id === id) ?? tasks[0];
  const isCreator = loggedInUser === task.createdBy;

  const getPriorityVariant = (priority: string) => {
    switch (priority.toLowerCase()) {
        case 'high': return 'destructive';
        case 'medium': return 'secondary';
        default: return 'outline';
    }
  }

  return (
    <div className="flex flex-col gap-4">
        <div>
            <Button variant="ghost" onClick={() => router.back()}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Tasks
            </Button>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <Card>
                <CardHeader>
                    <CardTitle>Task Details</CardTitle>
                    <CardDescription>Task ID: {id}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <h3 className="font-semibold text-lg">{task.title}</h3>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">Priority:</span>
                            <Badge variant={getPriorityVariant(task.priority)}>{task.priority}</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">Category:</span>
                            <Badge variant="outline">{task.category}</Badge>
                        </div>
                         <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">Assignee:</span>
                            <span className="font-medium">{task.assignee}</span>
                        </div>
                         <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">Created By:</span>
                            <span className="font-medium">{task.createdBy}</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="status">Status:</Label>
                        <Select defaultValue={task.status}>
                            <SelectTrigger id="status">
                                <SelectValue placeholder="Change status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Open">Open</SelectItem>
                                <SelectItem value="In Progress">In Progress</SelectItem>
                                <SelectItem value="Completed">Completed</SelectItem>
                                <SelectItem value="On Hold">On Hold</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                </CardContent>
                <CardFooter>
                    <Button className="w-full" disabled={!isCreator}>
                        {isCreator ? 'Close Task' : 'Close Task (Creator Only)'}
                    </Button>
                </CardFooter>
            </Card>
          </div>
          <div className="md:col-span-2">
            <Chat />
          </div>
        </div>
    </div>
  );
}
