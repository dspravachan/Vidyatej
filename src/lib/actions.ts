
'use server';

import { analyzeSkillGaps } from '@/ai/flows/skill-gap-analysis';
import { generateCareerRoadmap } from '@/ai/flows/generate-career-roadmap';
import { getDynamicJobRecommendations } from '@/ai/flows/dynamic-job-recommendations';
import { resumeImprovementSuggestions } from '@/ai/flows/resume-improvement-suggestions';
import { generateSkillTest } from '@/ai/flows/generate-skill-test';
import { analyzeSkillTestResults } from '@/ai/flows/analyze-skill-test-results';

import type {
  ServerActionResponse,
  AnalyzeSkillGapsInput,
  AnalyzeSkillGapsOutput,
  GenerateCareerRoadmapInput,
  GenerateCareerRoadmapOutput,
  GenerateSkillTestInput,
  GenerateSkillTestOutput,
  DynamicJobRecommendationsInput,
  DynamicJobRecommendationsOutput,
  ResumeImprovementSuggestionsInput,
  ResumeImprovementSuggestionsOutput,
  AnalyzeSkillTestResultsInput,
  AnalyzeSkillTestResultsOutput,
} from './types';

export async function analyzeSkillGapsAction(
  input: AnalyzeSkillGapsInput
): Promise<ServerActionResponse<AnalyzeSkillGapsOutput>> {
  try {
    const data = await analyzeSkillGaps(input);
    return { data };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'An unknown error occurred.' };
  }
}

export async function generateRoadmapAction(
    input: GenerateCareerRoadmapInput
): Promise<ServerActionResponse<GenerateCareerRoadmapOutput>> {
    try {
        const data = await generateCareerRoadmap(input);
        return { data };
    } catch (error) {
        return { error: error instanceof Error ? error.message: 'An unknown error occurred.' };
    }
}


export async function generateCareerRoadmapAction(
  input: GenerateCareerRoadmapInput
): Promise<ServerActionResponse<GenerateCareerRoadmapOutput>> {
    try {
        const data = await generateCareerRoadmap(input);
        return { data };
    } catch (error) {
        return { error: error instanceof Error ? error.message: 'An unknown error occurred.' };
    }
}

export async function generateSkillTestAction(
  input: GenerateSkillTestInput
): Promise<ServerActionResponse<GenerateSkillTestOutput>> {
  try {
    const data = await generateSkillTest(input);
    return { data };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'An unknown error occurred.' };
  }
}

export async function resumeImprovementSuggestionsAction(
  input: ResumeImprovementSuggestionsInput
): Promise<ServerActionResponse<ResumeImprovementSuggestionsOutput>> {
  try {
    const data = await resumeImprovementSuggestions(input);
    return { data };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'An unknown error occurred.' };
  }
}

export async function getDynamicJobRecommendationsAction(
  input: DynamicJobRecommendationsInput
): Promise<ServerActionResponse<DynamicJobRecommendationsOutput>> {
  try {
    const data = await getDynamicJobRecommendations(input);
    return { data };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'An unknown error occurred.' };
  }
}

export async function analyzeSkillTestResultsAction(
  input: AnalyzeSkillTestResultsInput
): Promise<ServerActionResponse<AnalyzeSkillTestResultsOutput>> {
  try {
    const data = await analyzeSkillTestResults(input);
    return { data };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'An unknown error occurred.' };
  }
}
