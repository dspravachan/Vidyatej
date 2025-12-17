'use server';

import {
  analyzeResumeAndSuggestImprovements,
  type AnalyzeResumeAndSuggestImprovementsInput,
} from '@/ai/flows/analyze-resume-and-suggest-improvements';
import {
  generateSkillTestAndProvideAnalysis,
  type SkillTestInput,
} from '@/ai/flows/generate-ai-skill-test-and-provide-analysis';
import {
  analyzeSkillGaps,
  type AnalyzeSkillGapsInput,
} from '@/ai/flows/skill-gap-analysis';
import {
  generatePersonalizedCareerRoadmap,
  type GeneratePersonalizedCareerRoadmapInput,
} from '@/ai/flows/generate-personalized-career-roadmap';
import {
  generateCareerRoadmap,
  type GenerateCareerRoadmapInput,
} from '@/ai/flows/generate-career-roadmap';
import {
  generateAIJobMatching,
  type AIJobMatchingInput,
} from '@/ai/flows/generate-ai-job-matching';
import type { ServerActionResponse } from './types';
import { generateSkillGapAnalysis } from '@/ai/flows/generate-skill-gap-analysis';


export async function generateSkillGapAnalysisAction(
  input: Parameters<typeof generateSkillGapAnalysis>[0]
): Promise<ServerActionResponse<Awaited<ReturnType<typeof generateSkillGapAnalysis>>>> {
  try {
    const data = await generateSkillGapAnalysis(input);
    return { data };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'An unknown error occurred.' };
  }
}

export async function analyzeSkillGapsAction(
  input: AnalyzeSkillGapsInput
): Promise<ServerActionResponse<Awaited<ReturnType<typeof analyzeSkillGaps>>>> {
  try {
    const data = await analyzeSkillGaps(input);
    return { data };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'An unknown error occurred.' };
  }
}

export async function generateRoadmapAction(
  input: GeneratePersonalizedCareerRoadmapInput
): Promise<ServerActionResponse<Awaited<ReturnType<typeof generatePersonalizedCareerRoadmap>>>> {
  try {
    const data = await generatePersonalizedCareerRoadmap(input);
    return { data };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'An unknown error occurred.' };
  }
}

export async function generateCareerRoadmapAction(
  input: GenerateCareerRoadmapInput
): Promise<ServerActionResponse<Awaited<ReturnType<typeof generateCareerRoadmap>>>> {
    try {
        const data = await generateCareerRoadmap(input);
        return { data };
    } catch (error) {
        return { error: error instanceof Error ? error.message: 'An unknown error occurred.' };
    }
}

export async function generateSkillTestAction(
  input: SkillTestInput
): Promise<ServerActionResponse<Awaited<ReturnType<typeof generateSkillTestAndProvideAnalysis>>>> {
  try {
    const data = await generateSkillTestAndProvideAnalysis(input);
    return { data };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'An unknown error occurred.' };
  }
}

export async function analyzeResumeAction(
  input: AnalyzeResumeAndSuggestImprovementsInput
): Promise<ServerActionResponse<Awaited<ReturnType<typeof analyzeResumeAndSuggestImprovements>>>> {
  try {
    const data = await analyzeResumeAndSuggestImprovements(input);
    return { data };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'An unknown error occurred.' };
  }
}

export async function generateJobMatchesAction(
  input: AIJobMatchingInput
): Promise<ServerActionResponse<Awaited<ReturnType<typeof generateAIJobMatching>>>> {
  try {
    const data = await generateAIJobMatching(input);
    return { data };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'An unknown error occurred.' };
  }
}
