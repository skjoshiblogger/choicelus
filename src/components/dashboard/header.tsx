
import { Bell, Search, PlusCircle, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SidebarTrigger } from '@/components/ui/sidebar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const notifications = [
    {
        title: "New Task: Follow up with Distributor",
        description: "MD assigned a new task to you.",
        link: "/tasks/1",
        icon: <PlusCircle className="h-4 w-4 text-green-500" />,
    },
    {
        title: "Task Reply in 'Collect payment'",
        description: "Rohan Verma replied to your comment.",
        link: "/tasks/2",
        icon: <MessageSquare className="h-4 w-4 text-blue-500" />,
    },
    {
        title: "New Order #ORD004",
        description: "A new order has been placed by Emma Brown.",
        link: "/orders/ORD004",
        icon: <PlusCircle className="h-4 w-4 text-green-500" />,
    },
]

export function Header() {
  const router = useRouter();
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-background/80 backdrop-blur-sm px-4 sm:px-6 lg:px-8">
        <SidebarTrigger className="md:hidden" />
        <div className="flex items-center gap-4">
             
        </div>
        <div className="flex w-full items-center justify-end gap-2 md:ml-auto md:w-auto">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full relative">
                  <Bell className="h-5 w-5" />
                  <span className="sr-only">Toggle notifications</span>
                  <span className="absolute top-0 right-0 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500 justify-center text-white text-[8px]">{notifications.length}</span>
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {notifications.map((notification, index) => (
                    <DropdownMenuItem key={index} asChild>
                        <Link href={notification.link} className="flex items-start gap-3">
                           {notification.icon}
                           <div className="grid gap-1">
                             <p className="font-semibold">{notification.title}</p>
                             <p className="text-xs text-muted-foreground">{notification.description}</p>
                           </div>
                        </Link>
                    </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="https://picsum.photos/100" alt="Admin" data-ai-hint="user avatar" />
                    <AvatarFallback>MD</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link href="/settings">Settings</Link></DropdownMenuItem>
                <DropdownMenuItem>Support</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => router.push('/login')}>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <svg
                className="w-24 h-24"
                viewBox="0 0 200 40"
                xmlns="http://www.w3.org/2000/svg"
            >
                <text x="0" y="30" fontFamily="Arial, sans-serif" fontSize="30" fontWeight="bold">
                <tspan fill="#d9534f">Ch</tspan>
                <tspan fill="#428bca">oi</tspan>
                <tspan fill="#5cb85c">ce</tspan>
                <tspan fill="#337ab7" fontSize="40" dy="-2">+</tspan>
                </text>
            </svg>
        </div>
    </header>
  );
}
