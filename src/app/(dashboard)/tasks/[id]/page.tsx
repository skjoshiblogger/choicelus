
'use client';
    
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Chat } from "@/components/tasks/chat";
import { useParams } from "next/navigation";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

const tasks = [
    { id: '1', title: "Follow up with Distributor ABC", status: "In Progress", priority: "High", assignee: "John Doe", category: "Order" },
    { id: '2', title: "Collect payment from Retailer XYZ", status: "Open", priority: "Medium", assignee: "Jane Smith", category: "Payment" },
    { id: '3', title: "Restock Product X", status: "Completed", priority: "Low", assignee: "John Doe", category: "General" },
];

export default function TaskDetailPage() {
  const params = useParams();
  const { id } = params;

  const task = tasks.find(t => t.id === id) ?? tasks[0];

  const getPriorityVariant = (priority: string) => {
    switch (priority.toLowerCase()) {
        case 'high': return 'destructive';
        case 'medium': return 'secondary';
        default: return 'outline';
    }
  }

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-1">
        <Card>
            <CardHeader>
                <CardTitle>Task Details</CardTitle>
                <CardDescription>Task ID: {id}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <h3 className="font-semibold text-lg">{task.title}</h3>
                <div className="flex justify-between items-center">
                    <span>Status:</span>
                    <Badge>{task.status}</Badge>
                </div>
                 <div className="flex justify-between items-center">
                    <span>Priority:</span>
                    <Badge variant={getPriorityVariant(task.priority)}>{task.priority}</Badge>
                </div>
                <div className="flex justify-between items-center">
                    <span>Category:</span>
                    <Badge variant="outline">{task.category}</Badge>
                </div>
                 <div className="flex justify-between items-center">
                    <span>Assignee:</span>
                    <span>{task.assignee}</span>
                </div>
            </CardContent>
        </Card>
      </div>
      <div className="md:col-span-2">
        <Chat />
      </div>
    </div>
  );
}
