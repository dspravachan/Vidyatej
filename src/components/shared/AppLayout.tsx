'use client';

import { usePathname } from 'next/navigation';
import AppHeader from './AppHeader';

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isHomePage = pathname === '/';

    if (isHomePage) {
        return <>{children}</>;
    }

    return (
        <div className="flex flex-col min-h-screen">
            <AppHeader />
            <main className="flex-1">{children}</main>
        </div>
    );
}
