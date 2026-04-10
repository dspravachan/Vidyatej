'use client';

import { usePathname } from 'next/navigation';
import AppHeader from './AppHeader';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

/**
 * AppLayout provides the base structure for the application.
 * It ensures the header is visible on all pages except the homepage.
 */
export default function AppLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [mounted, setMounted] = useState(false);
    
    // Safety check for hydration
    useEffect(() => {
        setMounted(true);
    }, []);

    const isHomePage = pathname === '/';

    return (
        <div className="flex flex-col min-h-screen">
            {/* 
                We use pathname directly to determine if the header should be visible.
                We avoid conditional mounting (&&) which can break hydration when navigating from / to /subpage.
                Instead, we always mount the header container but hide it via CSS on the homepage.
            */}
            <div className={cn("no-print", (isHomePage || !mounted) ? "hidden" : "block")}>
                <AppHeader />
            </div>
            
            <main className={cn("flex-1", isHomePage && "p-0")}>
                {children}
            </main>
        </div>
    );
}
