import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { PlusCircle, Trash2 } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function NewOrderPage() {
  return (
    <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Create New Order</h1>
        <div className="grid gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Order Items</CardTitle>
                        <CardDescription>Add products to the order.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[40%]">Product</TableHead>
                                    <TableHead>Variant</TableHead>
                                    <TableHead>Quantity</TableHead>
                                    <TableHead>Price</TableHead>
                                    <TableHead></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell>Aromatic Bliss Coffee Beans</TableCell>
                                    <TableCell>
                                        <Select>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select variant" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="250gm">250gm</SelectItem>
                                                <SelectItem value="500gm">500gm</SelectItem>
                                                <SelectItem value="1kg">1kg</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </TableCell>
                                    <TableCell>
                                        <Input type="number" defaultValue="2" className="w-20" />
                                    </TableCell>
                                    <TableCell>$15.99</TableCell>
                                    <TableCell>
                                        <Button variant="ghost" size="icon">
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>Sunrise Citrus Tea</TableCell>
                                    <TableCell>
                                      <Select>
                                          <SelectTrigger>
                                              <SelectValue placeholder="Select variant" />
                                          </SelectTrigger>
                                          <SelectContent>
                                              <SelectItem value="50bags">50 bags</SelectItem>
                                              <SelectItem value="100bags">100 bags</SelectItem>
                                          </SelectContent>
                                      </Select>
                                    </TableCell>
                                    <TableCell>
                                        <Input type="number" defaultValue="1" className="w-20" />
                                    </TableCell>
                                    <TableCell>$8.49</TableCell>
                                    <TableCell>
                                        <Button variant="ghost" size="icon">
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                        <Button variant="outline" className="mt-4">
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Item
                        </Button>
                    </CardContent>
                </Card>
            </div>
            <div className="space-y-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Customer</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <Label htmlFor="distributor">Distributor / Retailer</Label>
                            <Input id="distributor" placeholder="Search customer..."/>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Order Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>$40.47</span>
                        </div>
                         <div className="flex justify-between">
                            <span>Tax (5%)</span>
                            <span>$2.02</span>
                        </div>
                         <div className="flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span>$42.49</span>
                        </div>
                        <Button className="w-full mt-4">Place Order</Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    </div>
  )
}
