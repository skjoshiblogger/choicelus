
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
        <div className="flex items-center gap-4">
             <SidebarTrigger className="md:hidden" />
             <svg
                className="w-32 h-auto"
                viewBox="0 0 300 150"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="glossy" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{stopColor: 'white', stopOpacity: 0.5}} />
                    <stop offset="100%" style={{stopColor: 'white', stopOpacity: 0.1}} />
                  </linearGradient>
                </defs>
                <ellipse cx="150" cy="75" rx="140" ry="60" fill="#d9534f" />
                <ellipse cx="150" cy="75" rx="140" ry="60" fill="url(#glossy)" />
                <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle" fontFamily="Brush Script MT, Cursive" fontSize="60" fill="white" fontWeight="bold">
                  Choice<tspan fontSize="70" dy="-0.2em">+</tspan>
                </text>
                <text x="285" y="45" fontSize="15" fill="white">TM</text>
              </svg>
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
        </div>
    </header>
  );
}
