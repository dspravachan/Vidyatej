import type {
  AnalyzeResumeAndSuggestImprovementsOutput,
} from '@/ai/flows/analyze-resume-and-suggest-improvements';
import type {
  SkillTestOutput,
} from '@/ai/flows/generate-ai-skill-test-and-provide-analysis';
import type {
    AnalyzeSkillGapsOutput as OriginalAnalyzeSkillGapsOutput
} from '@/ai/flows/skill-gap-analysis';
import type {
  GeneratePersonalizedCareerRoadmapOutput,
  GeneratePersonalizedCareerRoadmapInput,
} from '@/ai/flows/generate-personalized-career-roadmap';
import type {
    GenerateCareerRoadmapOutput as OriginalGenerateCareerRoadmapOutput
} from '@/ai/flows/generate-career-roadmap';
import type {
  AIJobMatchingOutput,
} from '@/ai/flows/generate-ai-job-matching';
import type { FormData } from './form-data';

export type SkillGapAnalysis = OriginalAnalyzeSkillGapsOutput;
export type Roadmap = GeneratePersonalizedCareerRoadmapOutput;
export type SkillTest = SkillTestOutput;
export type ResumeAnalysis = AnalyzeResumeAndSuggestImprovementsOutput;
export type JobMatches = AIJobMatchingOutput;
export type RoadmapRequest = GeneratePersonalizedCareerRoadmapInput;

export type ServerActionResponse<T> = {
  data?: T;
  error?: string;
};

export type SkillGapAnalysisOutput = SkillGapAnalysis;
export type { FormData };

export type AnalyzeSkillGapsOutput = OriginalAnalyzeSkillGapsOutput;
export type GenerateCareerRoadmapOutput = OriginalGenerateCareerRoadmapOutput;
