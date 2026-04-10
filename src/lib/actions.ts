'use server';

import { analyzeSkillGaps } from '@/ai/flows/skill-gap-analysis';
import { generateCareerRoadmap } from '@/ai/flows/generate-career-roadmap';
import { getDynamicJobRecommendations } from '@/ai/flows/dynamic-job-recommendations';
import { resumeImprovementSuggestions } from '@/ai/flows/resume-improvement-suggestions';
import { extractTextFromResume } from '@/ai/flows/extract-text-from-resume';
import { generateSkillTest } from '@/ai/flows/generate-skill-test';
import { analyzeSkillTestResults } from '@/ai/flows/analyze-skill-test-results';


import type {
  ServerActionResponse,
  AnalyzeSkillGapsInput,
  AnalyzeSkillGapsOutput,
  GenerateCareerRoadmapInput,
  GenerateCareerRoadmapOutput,
  DynamicJobRecommendationsInput,
  DynamicJobRecommendationsOutput,
  ResumeImprovementSuggestionsInput,
  ResumeImprovementSuggestionsOutput,
  ExtractTextFromResumeInput,
  GenerateSkillTestInput,
  GenerateSkillTestOutput,
  AnalyzeSkillTestResultsInput,
  AnalyzeSkillTestResultsOutput,
} from './types';

/**
 * A helper function to retry AI flow calls in case of transient service errors (503, 429).
 */
async function withRetry<T>(fn: () => Promise<T>, retries = 3, delay = 5000): Promise<T> {
  try {
    return await fn();
  } catch (error: any) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`AI Flow Attempt Failed: ${errorMessage}`);
    
    const isRateLimit = errorMessage.includes('429') || errorMessage.toLowerCase().includes('too many requests');
    const isOverloaded = errorMessage.includes('503') || errorMessage.toLowerCase().includes('overloaded');
    
    const isTransient = isRateLimit || isOverloaded;

    if (isTransient && retries > 0) {
      // If it's a rate limit error, wait much longer (exponential backoff)
      const actualDelay = isRateLimit ? delay * 2.5 : delay;
      console.log(`Retrying AI flow due to ${isRateLimit ? 'Rate Limit' : 'Overload'}... (${retries} retries left). Waiting ${actualDelay}ms`);
      await new Promise((resolve) => setTimeout(resolve, actualDelay));
      return withRetry(fn, retries - 1, actualDelay);
    }
    throw error;
  }
}

export async function analyzeSkillGapsAction(
  input: AnalyzeSkillGapsInput
): Promise<ServerActionResponse<AnalyzeSkillGapsOutput>> {
  try {
    const data = await withRetry(() => analyzeSkillGaps(input));
    return { data };
  } catch (error) {
    console.error('analyzeSkillGapsAction Error:', error);
    return { error: error instanceof Error ? error.message : 'An unknown error occurred.' };
  }
}


export async function generateCareerRoadmapAction(
  input: GenerateCareerRoadmapInput
): Promise<ServerActionResponse<GenerateCareerRoadmapOutput>> {
    try {
        const data = await withRetry(() => generateCareerRoadmap(input));
        return { data };
    } catch (error) {
        console.error('generateCareerRoadmapAction Error:', error);
        return { error: error instanceof Error ? error.message: 'An unknown error occurred.' };
    }
}

export async function resumeImprovementSuggestionsAction(
  input: ExtractTextFromResumeInput
): Promise<ServerActionResponse<ResumeImprovementSuggestionsOutput>> {
  try {
    // Step 1: Extract Text
    const textExtractionOutput = await withRetry(() => extractTextFromResume(input));
    if (!textExtractionOutput.resumeText) {
        throw new Error('Failed to extract text from resume.');
    }
    
    // Step 2: Analyze Text
    const analysisInput: ResumeImprovementSuggestionsInput = {
        resumeText: textExtractionOutput.resumeText
    };
    const data = await withRetry(() => resumeImprovementSuggestions(analysisInput));
    
    return { data };
  } catch (error) {
    console.error('resumeImprovementSuggestionsAction Error:', error);
    return { error: error instanceof Error ? error.message : 'An unknown error occurred.' };
  }
}

export async function getDynamicJobRecommendationsAction(
  input: DynamicJobRecommendationsInput
): Promise<ServerActionResponse<DynamicJobRecommendationsOutput>> {
  try {
    const data = await withRetry(() => getDynamicJobRecommendations(input));
    return { data };
  } catch (error) {
    console.error('getDynamicJobRecommendationsAction Error:', error);
    return { error: error instanceof Error ? error.message : 'An unknown error occurred.' };
  }
}

export async function generateSkillTestAction(
    input: GenerateSkillTestInput
): Promise<ServerActionResponse<GenerateSkillTestOutput>> {
    try {
        const data = await withRetry(() => generateSkillTest(input));
        return { data };
    } catch (error) {
        console.error('generateSkillTestAction Error:', error);
        return { error: error instanceof Error ? error.message: 'An unknown error occurred.' };
    }
}

export async function analyzeSkillTestResultsAction(
    input: AnalyzeSkillTestResultsInput
): Promise<ServerActionResponse<AnalyzeSkillTestResultsOutput>> {
    try {
        const data = await withRetry(() => analyzeSkillTestResults(input));
        return { data };
    } catch (error) {
        console.error('analyzeSkillTestResultsAction Error:', error);
        return { error: error instanceof Error ? error.message: 'An unknown error occurred.' };
    }
}
