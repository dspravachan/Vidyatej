'use client';

import { Suspense } from 'react';
import PageHeader from '@/components/shared/PageHeader';
import JobResults from '@/components/jobs/JobResults';
import { Loader2, ArrowLeft } from 'lucide-react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

// Wrapper to safely use useSearchParams inside Suspense
function JobSearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const careerGoal = searchParams.get('careerGoal') || 'Software Engineer';
  const resumeSummary = searchParams.get('resumeSummary') || `Seeking a role as a ${careerGoal}.`;
  
  return (
    <>
      <div className="flex justify-start mb-4">
        <Button variant="outline" onClick={() => router.push('/resume-analyzer')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Return to Results
        </Button>
      </div>
      <PageHeader
        title={`Job Matches for a ${careerGoal}`}
        description="Here are some AI-curated job opportunities based on your profile."
      />
      <div className="mt-8">
        <JobResults careerGoal={careerGoal} resumeSummary={resumeSummary} />
      </div>
    </>
  );
}

export default function JobSearchPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <Suspense fallback={
        <div className="flex flex-col items-center justify-center min-h-[50vh]">
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">Loading job matches...</p>
        </div>
      }>
        <JobSearchContent />
      </Suspense>
    </div>
  );
}
