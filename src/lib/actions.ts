
'use server';

import { generateSkillTestAndProvideAnalysis } from '@/ai/flows/generate-ai-skill-test-and-provide-analysis';
import { analyzeSkillGaps } from '@/ai/flows/skill-gap-analysis';
import { generatePersonalizedCareerRoadmap } from '@/ai/flows/generate-personalized-career-roadmap';
import { generateCareerRoadmap } from '@/ai/flows/generate-career-roadmap';
import { generateAIJobMatching } from '@/ai/flows/generate-ai-job-matching';
import { resumeImprovementSuggestions } from '@/ai/flows/resume-improvement-suggestions';
import type {
  ServerActionResponse,
  AnalyzeSkillGapsInput,
  AnalyzeSkillGapsOutput,
  GenerateCareerRoadmapInput,
  GenerateCareerRoadmapOutput,
  SkillTestInput,
  SkillTestOutput,
  AIJobMatchingInput,
  AIJobMatchingOutput,
  ResumeImprovementSuggestionsInput,
  ResumeImprovementSuggestionsOutput,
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
  input: SkillTestInput
): Promise<ServerActionResponse<SkillTestOutput>> {
  try {
    const data = await generateSkillTestAndProvideAnalysis(input);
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

export async function generateJobMatchesAction(
  input: AIJobMatchingInput
): Promise<ServerActionResponse<AIJobMatchingOutput>> {
  try {
    const data = await generateAIJobMatching(input);
    return { data };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'An unknown error occurred.' };
  }
}
