'use client';

import Link from 'next/link';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from '../ui/sheet';
import { Menu, Rocket, FileText, Briefcase, Target } from 'lucide-react';
import VidyatejLogo from '../VidyatejLogo';
import DynamicBreadcrumb from './DynamicBreadcrumb';

const navLinks = [
    { href: '/roadmap', label: 'Roadmap Generator', icon: Rocket },
    { href: '/resume-analyzer', label: 'Resume Analyzer', icon: FileText },
    { href: '/skill-fit-test', label: 'Skill-Fit Test', icon: Target },
    { href: '/find-jobs', label: 'Find Jobs', icon: Briefcase },
];

export default function AppHeader() {
    return (
        <header className="sticky top-0 z-50 flex items-center justify-between px-4 h-16 bg-background/80 backdrop-blur-sm border-b no-print">
            <div className="flex items-center gap-4">
                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="outline" size="icon" className="md:hidden">
                            <Menu className="h-5 w-5" />
                            <span className="sr-only">Toggle Menu</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-[300px]">
                        <SheetHeader className="sr-only">
                            <SheetTitle>Navigation Menu</SheetTitle>
                            <SheetDescription>
                                Access the core features of Vidyatej AI Career Compass.
                            </SheetDescription>
                        </SheetHeader>
                        <nav className="flex flex-col gap-4 p-4">
                            <Link href="/" className="mb-4">
                                <VidyatejLogo />
                            </Link>
                            {navLinks.map(({ href, label, icon: Icon }) => (
                                <Link
                                    key={href}
                                    href={href}
                                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted"
                                >
                                    <Icon className="h-5 w-5" />
                                    {label}
                                </Link>
                            ))}
                        </nav>
                    </SheetContent>
                </Sheet>
                <div className="hidden md:block">
                     <DynamicBreadcrumb />
                </div>
            </div>
            <div className="md:hidden">
                <Link href="/">
                    <VidyatejLogo iconOnly />
                </Link>
            </div>
            <div className="hidden md:block">
                 <Link href="/">
                    <VidyatejLogo />
                </Link>
            </div>
        </header>
    );
}
