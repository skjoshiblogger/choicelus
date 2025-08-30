"use client"

import { usePathname } from 'next/navigation';
import {
  Briefcase,
  Home,
  Package,
  Settings,
  ShoppingCart,
  Users,
  MessageSquare,
  ClipboardCheck,
  BarChart3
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

const links = [
  { href: '/', label: 'Dashboard', icon: Home },
  { href: '/products', label: 'Products', icon: Package },
  { href: '/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/attendance', label: 'Attendance', icon: ClipboardCheck },
  { href: '/tasks', label: 'Tasks', icon: MessageSquare },
  { href: '/reports', label: 'Reports', icon: BarChart3 },
  { href: '/team', label: 'Team', icon: Users },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
            <Briefcase className="w-8 h-8 text-sidebar-primary" />
            <h1 className="text-xl font-semibold text-sidebar-foreground">OrderFlow</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {links.map((link) => (
            <SidebarMenuItem key={link.href}>
              <Link href={link.href} passHref legacyBehavior>
                <SidebarMenuButton
                  isActive={pathname === link.href}
                  tooltip={link.label}
                  asChild
                >
                  <a href={link.href}>
                    <link.icon />
                    <span>{link.label}</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/settings" passHref legacyBehavior>
              <SidebarMenuButton isActive={pathname === '/settings'} tooltip="Settings" asChild>
                <a href="/settings">
                    <Settings />
                    <span>Settings</span>
                </a>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="flex items-center gap-3 p-2 rounded-lg bg-sidebar-accent/50">
          <Avatar className="h-10 w-10">
            <AvatarImage src="https://picsum.photos/100" alt="Admin" data-ai-hint="user avatar" />
            <AvatarFallback>SA</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-sidebar-foreground">Super Admin</span>
            <span className="text-xs text-sidebar-foreground/70">admin@orderflow.com</span>
          </div>
        </div>
      </SidebarFooter>
    </>
  );
}
