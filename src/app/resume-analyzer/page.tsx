'use client';
import Link from 'next/link';
import ResumeAnalyzer from '@/components/Resume/ResumeAnalyzer';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/shared/PageHeader';

export default function ResumeAnalyzerPage() {
  return (
    <div className="container mx-auto px-4 py-12">
        <div className="flex justify-start mb-4">
            <Button variant="outline" asChild>
            <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Return to Home
            </Link>
            </Button>
        </div>
        <PageHeader
            title="AI Resume Analyzer"
            description="Upload your resume (PDF, DOCX, or image) to get instant, AI-powered feedback."
        />
        <div className="max-w-2xl mx-auto mt-8">
            <ResumeAnalyzer />
        </div>
    </div>
  );
}
