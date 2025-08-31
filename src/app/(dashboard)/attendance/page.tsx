import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MapPin } from "lucide-react";
import Link from "next/link";

export default function AttendancePage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Attendance</h1>
        <Button asChild>
          <Link href="#">
            <MapPin className="mr-2 h-4 w-4" /> Mark Today's Attendance
          </Link>
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Attendance History</CardTitle>
          <CardDescription>Your attendance record for the last 7 days.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Clock In Time</TableHead>
                <TableHead>Location</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>2023-10-26</TableCell>
                <TableCell><Badge>Present</Badge></TableCell>
                <TableCell>09:02 AM</TableCell>
                <TableCell>New York, NY</TableCell>
              </TableRow>
               <TableRow>
                <TableCell>2023-10-25</TableCell>
                <TableCell><Badge>Present</Badge></TableCell>
                <TableCell>08:58 AM</TableCell>
                <TableCell>Brooklyn, NY</TableCell>
              </TableRow>
               <TableRow>
                <TableCell>2023-10-24</TableCell>
                <TableCell><Badge variant="destructive">Absent</Badge></TableCell>
                <TableCell>--</TableCell>
                <TableCell>--</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
