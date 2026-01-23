'use client';
import { RoadmapProvider, useRoadmap } from '@/contexts/RoadmapContext';
import RoadmapForm from '@/components/Roadmap/RoadmapForm';
import PersonalizedRoadmap from '@/components/Roadmap/PersonalizedRoadmap';
import SkillGapAnalysis from '@/components/Roadmap/SkillGapAnalysis';


function RoadmapGeneratorPage() {
  const { currentStep } = useRoadmap();

  return (
      <main className="container mx-auto px-4 pt-12 pb-12 max-w-4xl">
        {currentStep === 0 && <RoadmapForm />}
        {currentStep === 1 && <SkillGapAnalysis />}
        {currentStep === 2 && <PersonalizedRoadmap />}
      </main>
  );
}


export default function RoadmapPage() {
    return (
        <RoadmapProvider>
            <RoadmapGeneratorPage />
        </RoadmapProvider>
    )
}
