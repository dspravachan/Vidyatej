import type {
  AnalyzeResumeAndSuggestImprovementsOutput,
} from '@/ai/flows/analyze-resume-and-suggest-improvements';
import type {
  SkillTestOutput,
} from '@/ai/flows/generate-ai-skill-test-and-provide-analysis';
import type {
  SkillGapAnalysisOutput,
} from '@/ai/flows/generate-skill-gap-analysis';
import type {
  GeneratePersonalizedCareerRoadmapOutput,
  GeneratePersonalizedCareerRoadmapInput,
} from '@/ai/flows/generate-personalized-career-roadmap';
import type {
  AIJobMatchingOutput,
} from '@/ai/flows/generate-ai-job-matching';

export type SkillGapAnalysis = SkillGapAnalysisOutput;
export type Roadmap = GeneratePersonalizedCareerRoadmapOutput;
export type SkillTest = SkillTestOutput;
export type ResumeAnalysis = AnalyzeResumeAndSuggestImprovementsOutput;
export type JobMatches = AIJobMatchingOutput;
export type RoadmapRequest = GeneratePersonalizedCareerRoadmapInput;

export type ServerActionResponse<T> = {
  data?: T;
  error?: string;
};
