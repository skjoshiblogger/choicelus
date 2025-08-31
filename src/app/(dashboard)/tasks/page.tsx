
'use client';

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PlusCircle } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

const tasks = [
    { id: '1', title: "Follow up with Distributor ABC", status: "In Progress", priority: "High", assignee: "Rohan Verma (SO)", createdBy: "Anjali Sharma (ASM)", category: "Order", date: "2024-07-30" },
    { id: '2', title: "Collect payment from Retailer XYZ", status: "Open", priority: "Medium", assignee: "Priya Singh (Salesman)", createdBy: "Rohan Verma (SO)", category: "Payment", date: "2024-07-29" },
    { id: '3', title: "Restock Product X", status: "Completed", priority: "Low", assignee: "Anjali Sharma (ASM)", createdBy: "MD (Super Admin)", category: "General", date: "2024-07-28" },
    { id: '4', title: "Visit 5 new outlets in South Zone", status: "Open", priority: "High", assignee: "Vikram Mehta (SO)", createdBy: "Anjali Sharma (ASM)", category: "Sales Visit", date: "2024-07-30" },
]

export default function TasksPage() {
  const router = useRouter();

  const getPriorityVariant = (priority: string) => {
    switch (priority.toLowerCase()) {
        case 'high': return 'destructive';
        case 'medium': return 'secondary';
        default: return 'outline';
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Tasks</h1>
        <Button asChild>
            <Link href="/tasks/new">
                <PlusCircle className="mr-2 h-4 w-4" /> Create New Task
            </Link>
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tasks.map(task => (
            <Card key={task.id} className="hover:bg-muted/50 cursor-pointer transition-colors flex flex-col" onClick={() => router.push(`/tasks/${task.id}`)}>
                <CardHeader>
                    <div className="flex justify-between items-start gap-2">
                        <CardTitle className="text-lg">{task.title}</CardTitle>
                        <Badge variant={getPriorityVariant(task.priority)}>{task.priority}</Badge>
                    </div>
                    <CardDescription>Created by: {task.createdBy}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow space-y-3">
                     <div className="text-sm text-muted-foreground">
                        <p><strong>Assigned to:</strong> {task.assignee}</p>
                        <p><strong>Status:</strong> <span className="font-semibold">{task.status}</span></p>
                        <p><strong>Category:</strong> {task.category}</p>
                        <p><strong>Date:</strong> {task.date}</p>
                    </div>
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  )
}
