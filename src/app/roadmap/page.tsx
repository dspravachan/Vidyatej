'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { generateRoadmapAction } from '@/lib/actions';
import { Sparkles, Bot, User, Clipboard, Check } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { Roadmap } from '@/lib/types';
import { RoadmapProvider, useRoadmap } from '@/contexts/RoadmapContext';
import RoadmapForm from '@/components/Roadmap/RoadmapForm';
import PersonalizedRoadmap from '@/components/Roadmap/PersonalizedRoadmap';
import SkillGapAnalysis from '@/components/Roadmap/SkillGapAnalysis';
import { Button } from '@/components/ui/button';


function RoadmapGeneratorPage() {
  const {
    currentStep,
  } = useRoadmap();


  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 bg-opacity-50 bg-bg-dark/80 backdrop-blur-sm">
        <Link href="/" className="logo flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-indigo-500" />
          VidyaTej
        </Link>
        <nav>
          <Link
            href="/#features"
            className="text-sm font-medium text-text-secondary hover:text-text-primary"
          >
            Features
          </Link>
        </nav>
      </header>
      <main className="container mx-auto px-4 py-24 max-w-4xl">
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
