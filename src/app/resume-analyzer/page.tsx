'use client';
import Link from 'next/link';
import ResumeAnalyzer from '@/components/Resume/ResumeAnalyzer';
import VidyatejLogo from '@/components/VidyatejLogo';

export default function ResumeAnalyzerPage() {
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 bg-background/80 backdrop-blur-sm border-b">
        <Link href="/" className="flex items-center gap-2">
          <VidyatejLogo className="h-10" />
        </Link>
        <nav>
          <Link
            href="/#features"
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            Features
          </Link>
        </nav>
      </header>
      <main className="container mx-auto px-4 pt-24 pb-12">
        <ResumeAnalyzer />
      </main>
    </>
  );
}
