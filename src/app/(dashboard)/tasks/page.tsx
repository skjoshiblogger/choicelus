import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

const tasks = [
    { id: '1', title: "Follow up with Distributor ABC", status: "In Progress", priority: "High", assignee: "John Doe", category: "Order" },
    { id: '2', title: "Collect payment from Retailer XYZ", status: "Open", priority: "Medium", assignee: "Jane Smith", category: "Payment" },
    { id: '3', title: "Restock Product X", status: "Completed", priority: "Low", assignee: "John Doe", category: "General" },
]

export default function TasksPage() {

  const getPriorityVariant = (priority: string) => {
    switch (priority.toLowerCase()) {
        case 'high': return 'destructive';
        case 'medium': return 'secondary';
        default: return 'outline';
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl font-bold tracking-tight">Tasks</h1>
      <div className="grid gap-4">
        {tasks.map(task => (
            <Link href={`/tasks/${task.id}`} key={task.id}>
                <Card className="hover:bg-muted/50 cursor-pointer transition-colors">
                    <CardHeader>
                        <div className="flex justify-between items-start">
                            <div className="flex-1">
                                <CardTitle>{task.title}</CardTitle>
                                <CardDescription>Assigned to: {task.assignee}</CardDescription>
                            </div>
                            <div className="flex items-center gap-2">
                                <Badge variant="outline">{task.category}</Badge>
                                <Badge variant={getPriorityVariant(task.priority)}>{task.priority}</Badge>
                                <Badge>{task.status}</Badge>
                            </div>
                        </div>
                    </CardHeader>
                </Card>
            </Link>
        ))}
      </div>
    </div>
  )
}
