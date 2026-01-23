'use client';
import ResumeAnalyzer from '@/components/Resume/ResumeAnalyzer';
import PageHeader from '@/components/shared/PageHeader';

export default function ResumeAnalyzerPage() {
  return (
    <div className="container mx-auto px-4 py-12">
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
