
'use server';

import { analyzeSkillGaps } from '@/ai/flows/skill-gap-analysis';
import { generateCareerRoadmap } from '@/ai/flows/generate-career-roadmap';
import { getDynamicJobRecommendations } from '@/ai/flows/dynamic-job-recommendations';
import { resumeImprovementSuggestions } from '@/ai/flows/resume-improvement-suggestions';
import { extractTextFromResume } from '@/ai/flows/extract-text-from-resume';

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

export async function resumeImprovementSuggestionsAction(
  input: ExtractTextFromResumeInput
): Promise<ServerActionResponse<ResumeImprovementSuggestionsOutput>> {
  try {
    // Step 1: Extract text from the resume file
    const textExtractionOutput = await extractTextFromResume(input);
    if (!textExtractionOutput.resumeText) {
        throw new Error('Failed to extract text from resume.');
    }
    
    // Step 2: Get improvement suggestions based on the extracted text
    const analysisInput: ResumeImprovementSuggestionsInput = {
        resumeText: textExtractionOutput.resumeText
    };
    const data = await resumeImprovementSuggestions(analysisInput);
    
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
