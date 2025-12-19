'use client';

import { Suspense } from 'react';
import PageHeader from '@/components/shared/PageHeader';
import JobResults from '@/components/jobs/JobResults';
import { Loader2, ArrowLeft } from 'lucide-react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

function JobSearchPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <Suspense fallback={
        <div className="text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin" />
            <p>Loading jobs...</p>
        </div>
      }>
        <JobResultsWrapper />
      </Suspense>
    </div>
  );
}

// Wrapper to safely use useSearchParams
function JobResultsWrapper() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const careerGoal = searchParams.get('careerGoal') || 'Software Engineer';
  const resumeSummary = searchParams.get('resumeSummary') || `Seeking a role as a ${careerGoal}.`;
  
  return (
    <>
      <div className="flex justify-start mb-4">
        <Button variant="outline" onClick={() => router.back()}>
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


export default JobSearchPage;
