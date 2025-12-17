"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { FormData } from '@/lib/form-data';
import type { AnalyzeSkillGapsOutput, GenerateCareerRoadmapOutput } from '@/lib/types';
import { initialFormData } from '@/lib/form-data';

export type RoadmapFormData = FormData;

interface RoadmapContextType {
  currentStep: number;
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
  formData: RoadmapFormData;
  setFormData: React.Dispatch<React.SetStateAction<RoadmapFormData>>;
  skillGapAnalysis: AnalyzeSkillGapsOutput | null;
  setSkillGapAnalysis: React.Dispatch<React.SetStateAction<AnalyzeSkillGapsOutput | null>>;
  personalizedRoadmap: GenerateCareerRoadmapOutput | null;
  setPersonalizedRoadmap: React.Dispatch<React.SetStateAction<GenerateCareerRoadmapOutput | null>>;
  isLoading: boolean;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
  error: string | null;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
  reset: () => void;
}

const RoadmapContext = createContext<RoadmapContextType | undefined>(undefined);

export const RoadmapProvider = ({ children }: { children: ReactNode }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<RoadmapFormData>(initialFormData);
  const [skillGapAnalysis, setSkillGapAnalysis] = useState<AnalyzeSkillGapsOutput | null>(null);
  const [personalizedRoadmap, setPersonalizedRoadmap] = useState<GenerateCareerRoadmapOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const reset = () => {
    setCurrentStep(0);
    setFormData(initialFormData);
    setSkillGapAnalysis(null);
    setPersonalizedRoadmap(null);
    setIsLoading(false);
    setError(null);
  };

  const value = {
    currentStep,
    setCurrentStep,
    formData,
    setFormData,
    skillGapAnalysis,
    setSkillGapAnalysis,
    personalizedRoadmap,
    setPersonalizedRoadmap,
    isLoading,
    setIsLoading,
    error,
    setError,
    reset,
  };

  return (
    <RoadmapContext.Provider value={value}>
      {children}
    </RoadmapContext.Provider>
  );
};

export const useRoadmap = (): RoadmapContextType => {
  const context = useContext(RoadmapContext);
  if (context === undefined) {
    throw new Error('useRoadmap must be used within a RoadmapProvider');
  }
  return context;
};
