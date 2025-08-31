
'use client';

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Filter, PlusCircle, RotateCcw, User } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, useMemo } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DateRange } from "react-day-picker";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Calendar as CalendarIcon } from "lucide-react";


const tasks = [
    { id: '1', title: "Follow up with Distributor ABC", status: "In Progress", priority: "High", assignee: "Rohan Verma (SO)", createdBy: "Anjali Sharma (ASM)", category: "Order", date: "2024-07-30" },
    { id: '2', title: "Collect payment from Retailer XYZ", status: "Open", priority: "Medium", assignee: "Priya Singh (Salesman)", createdBy: "Rohan Verma (SO)", category: "Payment", date: "2024-07-29" },
    { id: '3', title: "Restock Product X", status: "Completed", priority: "Low", assignee: "Anjali Sharma (ASM)", createdBy: "MD (Super Admin)", category: "General", date: "2024-07-28" },
    { id: '4', title: "Visit 5 new outlets in South Zone", status: "Open", priority: "High", assignee: "Vikram Mehta (SO)", createdBy: "Anjali Sharma (ASM)", category: "Sales Visit", date: "2024-07-30" },
    { id: '5', title: "Submit weekly report", status: "Completed", priority: "Medium", assignee: "Rohan Verma (SO)", createdBy: "Anjali Sharma (ASM)", category: "General", date: "2024-07-26" },
];

function DatePickerWithRange({
  className,
  date,
  setDate,
}: React.HTMLAttributes<HTMLDivElement> & { date: DateRange | undefined, setDate: (date: DateRange | undefined) => void}) {
  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "w-full sm:w-[260px] justify-start text-left font-normal",
              !date && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "LLL dd, y")} -{" "}
                  {format(date.to, "LLL dd, y")}
                </>
              ) : (
                format(date.from, "LLL dd, y")
              )
            ) : (
              <span>Pick a date range</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={setDate}
            numberOfMonths={2}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}

export default function TasksPage() {
  const router = useRouter();

  const defaultDateRange = {
    from: new Date(new Date().setMonth(new Date().getMonth() - 1)),
    to: new Date(),
  };

  const [statusFilter, setStatusFilter] = useState('all');
  const [creatorFilter, setCreatorFilter] = useState('all');
  const [dateRange, setDateRange] = useState<DateRange | undefined>(defaultDateRange);

  const uniqueCreators = useMemo(() => {
    const creators = tasks.map(task => task.createdBy);
    return ['all', ...Array.from(new Set(creators))];
  }, []);
  
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
        const taskDate = new Date(task.date);
        const fromDate = dateRange?.from ? new Date(dateRange.from) : null;
        const toDate = dateRange?.to ? new Date(dateRange.to) : null;

        if (fromDate) fromDate.setHours(0,0,0,0);
        if (toDate) toDate.setHours(23,59,59,999);

        return (
            (statusFilter === 'all' || task.status.toLowerCase() === statusFilter.toLowerCase()) &&
            (creatorFilter === 'all' || task.createdBy === creatorFilter) &&
            (!fromDate || taskDate >= fromDate) &&
            (!toDate || taskDate <= toDate)
        );
    });
  }, [statusFilter, creatorFilter, dateRange]);


  const handleClearFilters = () => {
    setStatusFilter('all');
    setCreatorFilter('all');
    setDateRange(defaultDateRange);
  }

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

       <Card>
            <CardHeader>
                <CardTitle>Filter Tasks</CardTitle>
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
                    <DatePickerWithRange date={dateRange} setDate={setDateRange} />
                     <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger>
                            <Filter className="h-3.5 w-3.5 mr-2" />
                            <SelectValue placeholder="Filter by Status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Statuses</SelectItem>
                            <SelectItem value="Open">Open</SelectItem>
                            <SelectItem value="In Progress">In Progress</SelectItem>
                            <SelectItem value="Completed">Completed</SelectItem>
                            <SelectItem value="On Hold">On Hold</SelectItem>
                        </SelectContent>
                    </Select>
                     <Select value={creatorFilter} onValueChange={setCreatorFilter}>
                        <SelectTrigger>
                            <User className="h-3.5 w-3.5 mr-2" />
                            <SelectValue placeholder="Filter by Creator" />
                        </SelectTrigger>
                        <SelectContent>
                             {uniqueCreators.map(c => <SelectItem key={c} value={c}>{c === 'all' ? 'All Creators' : c}</SelectItem>)}
                        </SelectContent>
                    </Select>
                 </div>
                 <div className="pt-2">
                    <Button variant="ghost" onClick={handleClearFilters}>
                        <RotateCcw className="mr-2 h-4 w-4" /> Clear Filters
                    </Button>
                 </div>
            </CardHeader>
        </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredTasks.length > 0 ? filteredTasks.map(task => (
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
        )) : (
             <div className="col-span-full text-center py-12">
                <p>No tasks found for the selected filters.</p>
            </div>
        )}
      </div>
    </div>
  )
}
