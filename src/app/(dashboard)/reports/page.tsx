
"use client"

import * as React from "react"
import { Calendar as CalendarIcon } from "lucide-react"
import { addDays, format } from "date-fns"
import type { DateRange } from "react-day-picker"
import { useRouter } from 'next/navigation';


import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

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
              "w-[300px] justify-start text-left font-normal",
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
              <span>Pick a date</span>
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

const reportData = [
  { id: 1, name: 'Salesman John', area: 'Area 1 (ASM)', role: 'Salesman', sales: '₹12,500', target: '₹15,000', achievement: '83.33%', date: '2023-10-01' },
  { id: 2, name: 'Salesman Doe', area: 'Area 1 (ASM)', role: 'Salesman', sales: '₹15,000', target: '₹15,000', achievement: '100%', date: '2023-10-05' },
  { id: 3, name: 'SO - North', area: 'Area 1 (ASM)', role: 'SO', sales: '₹55,000', target: '₹60,000', achievement: '91.67%', date: '2023-10-10' },
  { id: 4, name: 'Area 1 (ASM)', area: 'Region A', role: 'ASM', sales: '₹250,000', target: '₹275,000', achievement: '90.91%', date: '2023-10-15' },
  { id: 5, name: 'Salesman Jane', area: 'Area 2 (ASM)', role: 'Salesman', sales: '₹10,200', target: '₹14,000', achievement: '72.86%', date: '2023-10-20' },
]


export default function ReportsPage() {
    const router = useRouter();
    const [asm, setAsm] = React.useState<string>("");
    const [so, setSo] = React.useState<string>("");
    const [salesman, setSalesman] = React.useState<string>("");
    const [date, setDate] = React.useState<DateRange | undefined>({
        from: new Date(2023, 9, 1),
        to: addDays(new Date(2023, 9, 20), 7),
    });
    const [filteredData, setFilteredData] = React.useState(reportData);


    const handleUserClick = (item: typeof reportData[0]) => {
        console.log("Navigating to details for user:", item.name);
        if (item.role === 'Salesman' || item.role === 'SO' || item.role === 'ASM') {
           const userId = `USR00${item.id}`;
           router.push(`/team`); 
        }
    };

    const handleSalesClick = (item: typeof reportData[0]) => {
        console.log("Navigating to sales data for:", item.name);
        router.push(`/reports`);
    }

    const handleApplyFilters = () => {
        let data = reportData;
        if (asm) {
            data = data.filter(item => item.area === asm);
        }
        if (so) {
            data = data.filter(item => item.name === so);
        }
        if (salesman) {
            data = data.filter(item => item.name === salesman);
        }
        if (date?.from && date?.to) {
            data = data.filter(item => {
                const itemDate = new Date(item.date);
                return itemDate >= date.from! && itemDate <= date.to!;
            });
        }
        setFilteredData(data);
    };

    const handleClearFilters = () => {
        setAsm("");
        setSo("");
        setSalesman("");
        setDate(undefined);
        setFilteredData(reportData);
    };

    const uniqueAsms = [...new Set(reportData.map(item => item.area))];
    const uniqueSos = [...new Set(reportData.filter(item => item.role === 'SO').map(item => item.name))];
    const uniqueSalesmen = [...new Set(reportData.filter(item => item.role === 'Salesman').map(item => item.name))];
    
    return (
        <div className="flex flex-col gap-4">
            <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
            
            <Card>
                <CardHeader>
                    <CardTitle>Sales Performance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex flex-wrap items-center gap-4">
                        <Select onValueChange={setAsm} value={asm}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Filter by ASM" />
                            </SelectTrigger>
                            <SelectContent>
                                {uniqueAsms.map(area => (
                                   <SelectItem key={area} value={area}>{area}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Select onValueChange={setSo} value={so}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Filter by SO" />
                            </SelectTrigger>
                            <SelectContent>
                               {uniqueSos.map(name => (
                                   <SelectItem key={name} value={name}>{name}</SelectItem>
                               ))}
                            </SelectContent>
                        </Select>
                        <Select onValueChange={setSalesman} value={salesman}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Filter by Salesman" />
                            </SelectTrigger>
                            <SelectContent>
                               {uniqueSalesmen.map(name => (
                                   <SelectItem key={name} value={name}>{name}</SelectItem>
                               ))}
                            </SelectContent>
                        </Select>
                        <DatePickerWithRange date={date} setDate={setDate} />
                         <Button onClick={handleApplyFilters}>Apply Filters</Button>
                         <Button variant="outline" onClick={handleClearFilters}>Clear Filters</Button>
                    </div>

                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>Area</TableHead>
                                <TableHead>Sales</TableHead>
                                <TableHead>Target</TableHead>
                                <TableHead>Achievement</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredData.map(item => (
                                <TableRow key={item.id}>
                                    <TableCell onClick={() => handleUserClick(item)} className="cursor-pointer hover:underline">{item.name}</TableCell>
                                    <TableCell onClick={() => handleUserClick(item)} className="cursor-pointer hover:underline">{item.role}</TableCell>
                                    <TableCell onClick={() => handleUserClick(item)} className="cursor-pointer hover:underline">{item.area}</TableCell>
                                    <TableCell onClick={() => handleSalesClick(item)} className="cursor-pointer hover:underline">{item.sales}</TableCell>
                                    <TableCell onClick={() => handleSalesClick(item)} className="cursor-pointer hover:underline">{item.target}</TableCell>
                                    <TableCell onClick={() => handleSalesClick(item)} className="cursor-pointer hover:underline">{item.achievement}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>

                </CardContent>
            </Card>
        </div>
    );
}
