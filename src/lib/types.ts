import type {
  AnalyzeResumeAndSuggestImprovementsOutput,
} from '@/ai/flows/analyze-resume-and-suggest-improvements';
import type {
  SkillTestOutput,
} from '@/ai/flows/generate-ai-skill-test-and-provide-analysis';
import type {
  GeneratePersonalizedCareerRoadmapOutput,
  GeneratePersonalizedCareerRoadmapInput,
} from '@/ai/flows/generate-personalized-career-roadmap';
import type {
  AIJobMatchingOutput,
} from '@/ai/flows/generate-ai-job-matching';
import type { FormData } from './form-data';
import { z } from 'zod';

export type Roadmap = GeneratePersonalizedCareerRoadmapOutput;
export type SkillTest = SkillTestOutput;
export type ResumeAnalysis = AnalyzeResumeAndSuggestImprovementsOutput;
export type JobMatches = AIJobMatchingOutput;
export type RoadmapRequest = GeneratePersonalizedCareerRoadmapInput;

export type ServerActionResponse<T> = {
  data?: T;
  error?: string;
};

export type { FormData };

// Skill Gap Analysis
const SkillLevel = z.enum(["Beginner", "Intermediate", "Advanced"]);
const SkillLevelMap = z.record(SkillLevel);

export const AnalyzeSkillGapsInputSchema = z.object({
  careerGoal: z.string().describe("The user's desired career goal."),
  skillLevels: SkillLevelMap.describe("A map of user's skills to their self-assessed proficiency levels."),
});
export type AnalyzeSkillGapsInput = z.infer<typeof AnalyzeSkillGapsInputSchema>;

const SkillGapDetailSchema = z.object({
    skill: z.string().describe("The name of the skill being analyzed."),
    currentLevel: SkillLevel.describe("The user's self-assessed skill level."),
    targetLevel: SkillLevel.describe("The skill level typically required by the industry for the specified career goal."),
    gapDescription: z.string().describe("A human-readable description of the skill gap (e.g., 'You are on track!', 'There is a significant gap to bridge.')."),
    recommendedActions: z.string().describe("A list of 2-3 specific, actionable recommendations for the user to bridge this gap, formatted as a simple bulleted list (e.g., '- Take an advanced course on data structures.\n- Build a project that uses API integration.')."),
});

export const AnalyzeSkillGapsOutputSchema = z.array(SkillGapDetailSchema);
export type AnalyzeSkillGapsOutput = z.infer<typeof AnalyzeSkillGapsOutputSchema>;


// Generate Career Roadmap
const SkillGapSchema = z.object({
  skill: z.string(),
  currentLevel: SkillLevel,
  targetLevel: SkillLevel,
  gapDescription: z.string(),
  recommendedActions: z.string(),
});

export const GenerateCareerRoadmapInputSchema = z.object({
  stream: z.string(),
  branch: z.string(),
  yearOfStudy: z.string(),
  careerGoal: z.string(),
  expectedSalaryRange: z.string(),
  skillLevels: SkillLevelMap,
  skillGapAnalysis: z.array(SkillGapSchema),
});
export type GenerateCareerRoadmapInput = z.infer<typeof GenerateCareerRoadmapInputSchema>;

const TimelinePhaseSchema = z.object({
  phase: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  tasks: z.array(z.string()),
});

export const GenerateCareerRoadmapOutputSchema = z.object({
  motivationalNudge: z.string(),
  skillsToMaster: z.array(z.string()),
  toolsToMaster: z.array(z.string()),
  estimatedTimeline: z.array(TimelinePhaseSchema),
  weeklyPlanner: z.array(z.string()),
  certificationBank: z.array(z.string()),
  projectIdeas: z.array(z.string()),
  resumeOutline: z.array(z.string()),
  interviewQuestions: z.array(z.string()),
  careerGrowthPaths: z.array(z.string()),
  jobMarketInsights: z.string(),
});
export type GenerateCareerRoadmapOutput = z.infer<typeof GenerateCareerRoadmapOutputSchema>;
