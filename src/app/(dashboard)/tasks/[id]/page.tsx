
'use client';
    
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Chat } from "@/components/tasks/chat";
import { useParams } from "next/navigation";

export default function TaskDetailPage() {
  const params = useParams();
  const { id } = params;

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-1">
        <Card>
            <CardHeader>
                <CardTitle>Task Details</CardTitle>
                <CardDescription>Task ID: {id}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <h3 className="font-semibold text-lg">Follow up with Distributor ABC</h3>
                <div className="flex justify-between">
                    <span>Status:</span>
                    <Badge>In Progress</Badge>
                </div>
                 <div className="flex justify-between">
                    <span>Priority:</span>
                    <Badge variant="destructive">High</Badge>
                </div>
                 <div className="flex justify-between">
                    <span>Assignee:</span>
                    <span>John Doe</span>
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
