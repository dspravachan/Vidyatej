"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { FormData } from '@/lib/form-data';
import type { SkillGapAnalysisOutput } from '@/lib/types';
import { initialFormData } from '@/lib/form-data';

interface RoadmapContextType {
  currentStep: number;
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
  formData: FormData | null;
  setFormData: React.Dispatch<React.SetStateAction<FormData | null>>;
  skillGapAnalysis: SkillGapAnalysisOutput | null;
  setSkillGapAnalysis: React.Dispatch<React.SetStateAction<SkillGapAnalysisOutput | null>>;
  isLoading: boolean;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
  error: string | null;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
}

const RoadmapContext = createContext<RoadmapContextType | undefined>(undefined);

export const RoadmapProvider = ({ children }: { children: ReactNode }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData | null>(initialFormData);
  const [skillGapAnalysis, setSkillGapAnalysis] = useState<SkillGapAnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const value = {
    currentStep,
    setCurrentStep,
    formData,
    setFormData,
    skillGapAnalysis,
    setSkillGapAnalysis,
    isLoading,
    setIsLoading,
    error,
    setError,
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
