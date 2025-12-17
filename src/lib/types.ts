import type {
  AnalyzeResumeAndSuggestImprovementsOutput,
} from '@/ai/flows/analyze-resume-and-suggest-improvements';
import type {
  SkillTestOutput,
} from '@/ai/flows/generate-ai-skill-test-and-provide-analysis';
import type {
  SkillGapAnalysisOutput as OriginalSkillGapAnalysisOutput,
} from '@/ai/flows/generate-skill-gap-analysis';
import type {
  GeneratePersonalizedCareerRoadmapOutput,
  GeneratePersonalizedCareerRoadmapInput,
} from '@/ai/flows/generate-personalized-career-roadmap';
import type {
  AIJobMatchingOutput,
} from '@/ai/flows/generate-ai-job-matching';
import type { FormData } from './form-data';

export type SkillGapAnalysis = OriginalSkillGapAnalysisOutput;
export type Roadmap = GeneratePersonalizedCareerRoadmapOutput;
export type SkillTest = SkillTestOutput;
export type ResumeAnalysis = AnalyzeResumeAndSuggestImprovementsOutput;
export type JobMatches = AIJobMatchingOutput;
export type RoadmapRequest = GeneratePersonalizedCareerRoadmapInput;

export type ServerActionResponse<T> = {
  data?: T;
  error?: string;
};

export type SkillGapAnalysisOutput = OriginalSkillGapAnalysisOutput;
export type { FormData };
