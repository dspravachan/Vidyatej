'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import JobFinder from '@/components/Jobs/JobFinder';
import PageHeader from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import VidyatejLoading from '@/components/VidyatejLoading';

function JobFinderPageContents() {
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
        title="AI Job Matchmaker"
        description="Our AI is searching for job opportunities tailored to your unique profile and career goals."
      />
      <div className="max-w-4xl mx-auto mt-8">
        <JobFinder />
      </div>
    </div>
  );
}

export default function JobFinderPage() {
    return (
        <Suspense fallback={<VidyatejLoading text="Loading job finder..."/>}>
            <JobFinderPageContents />
        </Suspense>
    )
}
