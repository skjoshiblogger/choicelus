
"use client"

import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  ShoppingCart,
  Users,
  MessageSquare,
  ClipboardCheck,
  BarChart3,
  UserSquare,
  Briefcase
} from 'lucide-react';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarContent
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';

const links = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/customers', label: 'Customers', icon: UserSquare },
  { href: '/products', label: 'Products', icon: Package },
  { href: '/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/attendance', label: 'Attendance', icon: ClipboardCheck },
  { href: '/tasks', label: 'Tasks', icon: MessageSquare },
  { href: '/reports', label: 'Reports', icon: BarChart3 },
  { href: '/team', label: 'Team', icon: Users },
];

export function Nav() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-3 p-2">
            <svg
              className="w-10 h-10"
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
            <h1 className="text-xl font-bold text-sidebar-foreground">Choice+</h1>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {links.map((link) => (
            <SidebarMenuItem key={link.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(link.href) && (link.href === '/' ? pathname === '/' : true)}
                tooltip={link.label}
              >
                <Link href={link.href}>
                  <link.icon />
                  <span>{link.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname === '/settings'} tooltip="Settings">
              <Link href="/settings">
                  <Settings />
                  <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="flex items-center justify-between p-2 rounded-lg bg-muted">
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://picsum.photos/100" alt="Admin" data-ai-hint="user avatar" />
                <AvatarFallback>MD</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-sidebar-foreground">MD</span>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => router.push('/login')}>
                <LogOut className="h-4 w-4" />
            </Button>
        </div>
      </SidebarFooter>
    </>
  );
}
