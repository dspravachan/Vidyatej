
'use server';

import { analyzeResumeAndSuggestImprovements } from '@/ai/flows/analyze-resume-and-suggest-improvements';
import { generateSkillTestAndProvideAnalysis } from '@/ai/flows/generate-ai-skill-test-and-provide-analysis';
import { analyzeSkillGaps } from '@/ai/flows/skill-gap-analysis';
import { generatePersonalizedCareerRoadmap } from '@/ai/flows/generate-personalized-career-roadmap';
import { generateCareerRoadmap } from '@/ai/flows/generate-career-roadmap';
import { generateAIJobMatching } from '@/ai/flows/generate-ai-job-matching';
import type {
  ServerActionResponse,
  AnalyzeSkillGapsInput,
  AnalyzeSkillGapsOutput,
  GeneratePersonalizedCareerRoadmapInput,
  GenerateCareerRoadmapInput,
  GenerateCareerRoadmapOutput,
  SkillTestInput,
  SkillTestOutput,
  AnalyzeResumeAndSuggestImprovementsInput,
  AnalyzeResumeAndSuggestImprovementsOutput,
  AIJobMatchingInput,
  AIJobMatchingOutput,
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

export async function analyzeResumeAction(
  input: AnalyzeResumeAndSuggestImprovementsInput
): Promise<ServerActionResponse<AnalyzeResumeAndSuggestImprovementsOutput>> {
  try {
    const data = await analyzeResumeAndSuggestImprovements(input);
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
