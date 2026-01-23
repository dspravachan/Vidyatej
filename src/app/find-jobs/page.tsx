'use client';

import { Suspense } from 'react';
import PageHeader from '@/components/shared/PageHeader';
import JobResults from '@/components/jobs/JobResults';
import { useSearchParams } from 'next/navigation';

// Wrapper to safely use useSearchParams inside Suspense
function JobSearchContent() {
  const searchParams = useSearchParams();
  const careerGoal = searchParams.get('careerGoal') || 'Software Engineer';
  const resumeSummary = searchParams.get('resumeSummary') || `Seeking a role as a ${careerGoal}.`;
  
  return (
    <>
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
      <Suspense fallback={null}>
        <JobSearchContent />
      </Suspense>
    </div>
  );
}
