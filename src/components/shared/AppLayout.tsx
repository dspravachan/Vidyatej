'use client';

import { usePathname } from 'next/navigation';
import AppHeader from './AppHeader';
import { cn } from '@/lib/utils';

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isHomePage = pathname === '/';

    return (
        <div className="flex flex-col min-h-screen">
            {/* Maintain consistent structure to prevent hydration issues during soft navigation */}
            {!isHomePage && <AppHeader />}
            <main className={cn("flex-1", isHomePage && "p-0")}>
                {children}
            </main>
        </div>
    );
}
