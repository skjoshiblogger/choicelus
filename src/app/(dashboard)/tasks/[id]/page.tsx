
import { TaskDetailClient } from "@/components/tasks/task-detail-client";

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

export default function TaskDetailPage({ params }: { params: { id: string } }) {
    const { id } = params;
    const task = tasks.find(t => t.id === id);

    if (!task) {
        return <div>Task not found</div>;
    }

    return <TaskDetailClient task={task} />;
}
