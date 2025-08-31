
"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Send } from "lucide-react";

export function Chat() {
    return (
        <Card className="flex flex-col h-[calc(100vh-10rem)]">
            <CardHeader>
                <CardTitle>Task Chat</CardTitle>
                <CardDescription>Discuss the task with the team.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto space-y-4">
                <div className="flex items-start gap-3">
                    <Avatar>
                        <AvatarImage src="https://picsum.photos/100?random=1" data-ai-hint="user avatar" />
                        <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div className="p-3 rounded-lg bg-muted max-w-xs">
                        <p className="font-semibold text-sm">John Doe</p>
                        <p className="text-sm">Hey, any update on this? The distributor is asking for the new product catalog.</p>
                        <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                    </div>
                </div>
                 <div className="flex items-start gap-3 flex-row-reverse">
                    <Avatar>
                        <AvatarImage src="https://picsum.photos/100?random=2" data-ai-hint="user avatar" />
                        <AvatarFallback>SA</AvatarFallback>
                    </Avatar>
                    <div className="p-3 rounded-lg bg-primary text-primary-foreground max-w-xs">
                        <p className="font-semibold text-sm">Super Admin <span className="text-xs text-primary-foreground/70">(to ASM Team)</span></p>
                        <p className="text-sm">I've just sent it to them. Also, let them know the payment is due next week.</p>
                         <p className="text-xs text-primary-foreground/70 mt-1">1 hour ago</p>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="pt-4 border-t flex flex-col items-start gap-4">
                 <div className="w-full">
                    <Label htmlFor="send-to" className="text-xs font-semibold">Send To</Label>
                    <Select defaultValue="all">
                        <SelectTrigger id="send-to">
                            <SelectValue placeholder="Select recipients" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All</SelectItem>
                            <SelectItem value="asm-team">ASM Team</SelectItem>
                            <SelectItem value="so-team">SO Team</SelectItem>
                            <SelectItem value="john-doe">John Doe</SelectItem>
                            <SelectItem value="jane-smith">Jane Smith</SelectItem>
                        </SelectContent>
                    </Select>
                 </div>
                <div className="flex w-full items-center space-x-2">
                    <Input id="message" placeholder="Type your message..." className="flex-1" autoComplete="off" />
                    <Button type="submit" size="icon">
                        <Send className="h-4 w-4" />
                        <span className="sr-only">Send</span>
                    </Button>
                </div>
            </CardFooter>
        </Card>
    )
}
