'use client';

import { usePathname } from 'next/navigation';
import AppHeader from './AppHeader';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [isMounted, setIsMounted] = useState(false);
    
    // Handle hydration safely to prevent mismatch
    useEffect(() => {
        setIsMounted(true);
    }, []);

    const isHomePage = pathname === '/';

    // We render a consistent structure even before mount to help React reconcile
    return (
        <div className="flex flex-col min-h-screen">
            {/* 
                Always render AppHeader in the React tree but control visibility with CSS.
                This prevents React from re-mounting the entire layout branch during navigation,
                which fixes hydration issues and interactive "lock-ups".
            */}
            <div className={cn("no-print", (!isMounted || isHomePage) ? "hidden" : "block")}>
                <AppHeader />
            </div>
            
            <main className={cn("flex-1", isHomePage && "p-0")}>
                {children}
            </main>
        </div>
    );
}
