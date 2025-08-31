
'use client'

import type { ReactNode } from 'react';
import { SidebarProvider, Sidebar, SidebarInset, useSidebar } from '@/components/ui/sidebar';
import { Nav } from '@/components/dashboard/nav';
import { Header } from '@/components/dashboard/header';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';

function AppLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const noLayoutRoutes = ['/login', '/register'];

  if (noLayoutRoutes.includes(pathname)) {
    return <>{children}</>;
  }

  return (
    <SidebarProvider>
      <Sidebar variant="floating" collapsible="icon">
        <Nav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}


export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
      <AppLayout>{children}</AppLayout>
  );
}
