'use client';
import Link from 'next/link';
import { RoadmapProvider, useRoadmap } from '@/contexts/RoadmapContext';
import RoadmapForm from '@/components/Roadmap/RoadmapForm';
import PersonalizedRoadmap from '@/components/Roadmap/PersonalizedRoadmap';
import SkillGapAnalysis from '@/components/Roadmap/SkillGapAnalysis';
import VidyatejLogo from '@/components/VidyatejLogo';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';


function RoadmapGeneratorPage() {
  const { currentStep } = useRoadmap();

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 bg-background/80 backdrop-blur-sm border-b">
        <Link href="/" className="flex items-center gap-2">
            <VidyatejLogo className="h-10" />
        </Link>
        <nav>
          <Button variant="outline" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Return to Home
            </Link>
          </Button>
        </nav>
      </header>
      <main className="container mx-auto px-4 pt-24 pb-12 max-w-4xl">
        {currentStep === 0 && <RoadmapForm />}
        {currentStep === 1 && <SkillGapAnalysis />}
        {currentStep === 2 && <PersonalizedRoadmap />}
      </main>
    </>
  );
}


export default function RoadmapPage() {
    return (
        <RoadmapProvider>
            <RoadmapGeneratorPage />
        </RoadmapProvider>
    )
}
