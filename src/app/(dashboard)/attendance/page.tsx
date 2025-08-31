
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, User, Calendar as CalendarIcon, Building, RotateCcw } from "lucide-react";
import Link from "next/link";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState, useMemo } from "react";
import { DateRange } from "react-day-picker";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const attendanceData = [
    { id: '1', user: 'Anjali Sharma', role: 'ASM', date: '2024-07-28', customer: 'Global Logistics (C&F)', location: 'Mumbai, MH', startTime: '09:02 AM', endTime: '05:10 PM', notes: 'Discussed Q3 targets.' },
    { id: '2', user: 'Rohan Verma', role: 'SO', date: '2024-07-28', customer: 'National Distributors', location: 'Delhi, DL', startTime: '09:30 AM', endTime: '06:00 PM', notes: 'Visited 15 retailers in the area.' },
    { id: '3', user: 'Priya Singh', role: 'Salesman', date: '2024-07-28', customer: 'City Wholesalers', location: 'Bangalore, KA', startTime: '10:00 AM', endTime: '05:45 PM', notes: 'Secured new orders from 5 new retailers.' },
    { id: '4', user: 'Anjali Sharma', role: 'ASM', date: '2024-07-27', customer: 'Statewide Supplies (SS)', location: 'Pune, MH', startTime: '08:55 AM', endTime: '04:50 PM', notes: 'Reviewed stock levels.' },
    { id: '5', user: 'Rohan Verma', role: 'SO', date: '2024-06-15', customer: 'Regional Traders', location: 'Ahmedabad, GJ', startTime: '09:15 AM', endTime: '05:30 PM', notes: 'Onboarded 2 new distributors.' },
    { id: '6', user: 'Vikram Mehta', role: 'SO', date: '2024-07-29', customer: 'City Wholesalers', location: 'Jaipur, RJ', startTime: '09:05 AM', endTime: '05:55 PM', notes: 'Market visit.' },
    { id: '7', user: 'Meera Desai', role: 'Salesman', date: '2024-07-29', customer: 'Regional Traders', location: 'Surat, GJ', startTime: '10:15 AM', endTime: '06:00 PM', notes: 'Collected payments.' },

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

export default function AttendancePage() {
    const defaultDateRange = {
        from: new Date(new Date().setMonth(new Date().getMonth() - 1)),
        to: new Date(),
    };
    
    const [roleFilter, setRoleFilter] = useState('all');
    const [userFilter, setUserFilter] = useState('all');
    const [distributorFilter, setDistributorFilter] = useState('all');
    const [dateRange, setDateRange] = useState<DateRange | undefined>(defaultDateRange);

    const uniqueUsers = useMemo(() => {
        const users = attendanceData
            .filter(item => roleFilter === 'all' || item.role.toLowerCase() === roleFilter)
            .map(a => a.user);
        return ['all', ...Array.from(new Set(users))];
    }, [roleFilter]);

     const uniqueDistributors = useMemo(() => {
        const distributors = attendanceData.map(a => a.customer.split(' (')[0]);
        return ['all', ...Array.from(new Set(distributors))];
    }, []);
    
    const filteredData = useMemo(() => {
        return attendanceData.filter(item => {
            const itemDate = new Date(item.date);
            const fromDate = dateRange?.from ? new Date(dateRange.from) : null;
            const toDate = dateRange?.to ? new Date(dateRange.to) : null;

            if (fromDate) fromDate.setHours(0,0,0,0);
            if (toDate) toDate.setHours(23,59,59,999);

            return (
                (roleFilter === 'all' || item.role.toLowerCase() === roleFilter) &&
                (userFilter === 'all' || item.user === userFilter) &&
                (distributorFilter === 'all' || item.customer.startsWith(distributorFilter)) &&
                (!fromDate || itemDate >= fromDate) &&
                (!toDate || itemDate <= toDate)
            );
        });
    }, [roleFilter, userFilter, dateRange, distributorFilter]);

    const handleRoleChange = (role: string) => {
        setRoleFilter(role);
        setUserFilter('all'); // Reset user filter when role changes
    }
    
    const handleClearFilters = () => {
        setRoleFilter('all');
        setUserFilter('all');
        setDistributorFilter('all');
        setDateRange(defaultDateRange);
    }


    return (
        <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Attendance & Visits</h1>
                <p className="text-muted-foreground">Monitor team attendance and field visit records.</p>
            </div>
            <Button asChild>
                <Link href="/attendance/mark">
                    <PlusCircle className="mr-2 h-4 w-4" /> Mark Today's Attendance
                </Link>
            </Button>
        </div>
        <Card>
            <CardHeader>
                <CardTitle>Filter Records</CardTitle>
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
                    <DatePickerWithRange date={dateRange} setDate={setDateRange} />
                    <Select value={roleFilter} onValueChange={handleRoleChange}>
                        <SelectTrigger>
                            <User className="h-3.5 w-3.5 mr-2" />
                            <SelectValue placeholder="Filter by Role" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Roles</SelectItem>
                            <SelectItem value="ASM">ASM</SelectItem>
                            <SelectItem value="SO">SO</SelectItem>
                            <SelectItem value="Salesman">Salesman</SelectItem>
                        </SelectContent>
                    </Select>
                     <Select value={userFilter} onValueChange={setUserFilter}>
                        <SelectTrigger>
                            <User className="h-3.5 w-3.5 mr-2" />
                            <SelectValue placeholder="Filter by User" />
                        </SelectTrigger>
                        <SelectContent>
                             {uniqueUsers.map(u => <SelectItem key={u} value={u}>{u === 'all' ? 'All Users' : u}</SelectItem>)}
                        </SelectContent>
                    </Select>
                     <Select value={distributorFilter} onValueChange={setDistributorFilter}>
                        <SelectTrigger>
                            <Building className="h-3.5 w-3.5 mr-2" />
                            <SelectValue placeholder="Filter by Distributor" />
                        </SelectTrigger>
                        <SelectContent>
                             {uniqueDistributors.map(d => <SelectItem key={d} value={d}>{d === 'all' ? 'All Customers' : d}</SelectItem>)}
                        </SelectContent>
                    </Select>
                 </div>
                 <div className="pt-2">
                    <Button variant="ghost" onClick={handleClearFilters}>
                        <RotateCcw className="mr-2 h-4 w-4" /> Clear Filters
                    </Button>
                 </div>
            </CardHeader>
            <CardContent>
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Customer Visited</TableHead>
                    <TableHead>Timings</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Notes</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                 {filteredData.length > 0 ? filteredData.map(item => (
                    <TableRow key={item.id}>
                        <TableCell>
                            <div className="font-medium">{item.user}</div>
                            <div className="text-sm text-muted-foreground">{item.role}</div>
                        </TableCell>
                        <TableCell>{item.date}</TableCell>
                        <TableCell>{item.customer}</TableCell>
                        <TableCell>{item.startTime} - {item.endTime}</TableCell>
                        <TableCell>{item.location}</TableCell>
                        <TableCell className="max-w-xs truncate">{item.notes}</TableCell>
                    </TableRow>
                 )) : (
                    <TableRow>
                        <TableCell colSpan={6} className="text-center h-24">No records found for the selected filters.</TableCell>
                    </TableRow>
                 )}
                </TableBody>
            </Table>
            </CardContent>
        </Card>
        </div>
    );
}

