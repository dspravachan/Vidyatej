

import type {
  GeneratePersonalizedCareerRoadmapOutput,
  GeneratePersonalizedCareerRoadmapInput,
} from '@/ai/flows/generate-personalized-career-roadmap';
import type { FormData } from './constants';
import { z } from 'zod';

export type Roadmap = GeneratePersonalizedCareerRoadmapOutput;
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
    recommendedActions: z.string().describe("A list of 2-3 specific, actionable recommendations for the user to bridge this gap, formatted as a simple bulleted list (e.g., '- Take an advanced course on data structures.\\n- Build a project that uses API integration.')."),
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

// Resume Improvement Suggestions - Step 1: Extract Text
export const ExtractTextFromResumeInputSchema = z.object({
  fileDataUri: z.string().describe("A resume file as a data URI."),
});
export type ExtractTextFromResumeInput = z.infer<typeof ExtractTextFromResumeInputSchema>;

export const ExtractTextFromResumeOutputSchema = z.object({
  resumeText: z.string().describe("The full text extracted from the resume document."),
});
export type ExtractTextFromResumeOutput = z.infer<typeof ExtractTextFromResumeOutputSchema>;


// Resume Improvement Suggestions - Step 2: Analyze Text
export const ResumeImprovementSuggestionsInputSchema = z.object({
  resumeText: z.string().describe("The full text of the resume to be analyzed."),
});
export type ResumeImprovementSuggestionsInput = z.infer<typeof ResumeImprovementSuggestionsInputSchema>;

export const ResumeImprovementSuggestionsOutputSchema = z.object({
  analysisMarkdown: z.string().describe("The full resume analysis formatted as a single markdown string."),
  detectedRole: z.string().describe("The specific job role inferred from the resume."),
});
export type ResumeImprovementSuggestionsOutput = z.infer<typeof ResumeImprovementSuggestionsOutputSchema>;


// #################################################################
// SKILL FIT TEST - TYPES
// #################################################################

// Main input schema for the orchestrator flow
export const GenerateSkillTestInputSchema = z.object({
  skills: z.array(z.string()),
  salaryExpectation: z.string(),
  careerGoal: z.string(),
  yearOfStudy: z.string(),
});
export type GenerateSkillTestInput = z.infer<typeof GenerateSkillTestInputSchema>;


// Individual Question Schemas with type discriminators
export const McqQuestionSchema = z.object({
  id: z.string(),
  question: z.string(),
  options: z.object({
    A: z.string(),
    B: z.string(),
    C: z.string(),
    D: z.string(),
  }),
  answer: z.string(),
  type: z.string(),
});

export const LogicQuestionSchema = z.object({
  id: z.string(),
  question: z.string(),
  options: z.object({
    A: z.string(),
    B: z.string(),
    C: z.string(),
    D: z.string(),
  }),
  answer: z.string(),
  type: z.string(),
});

export const ProgrammingQuestionSchema = z.object({
  id: z.string(),
  question: z.string(),
  code: z.string().optional(),
  language: z.string().optional(),
  answer: z.string(),
  type: z.string(),
});

export const DebugQuestionSchema = z.object({
  id: z.string(),
  question: z.string(),
  code: z.string(),
  language: z.string().optional(),
  answer: z.string(),
  type: z.string(),
});

// A generic question type for the UI using a union of the specific schemas
const QuestionSchema = z.union([
    McqQuestionSchema,
    LogicQuestionSchema,
    ProgrammingQuestionSchema,
    DebugQuestionSchema,
]);
export type Question = z.infer<typeof QuestionSchema>;


// Output schema for the test generation flow
export const GenerateSkillTestOutputSchema = z.object({
  questions: z.array(QuestionSchema),
});
export type GenerateSkillTestOutput = z.infer<typeof GenerateSkillTestOutputSchema>;



// Analyze Skill Test Results
const IncorrectAnswerSchema = z.object({
  question: z.string(),
  yourAnswer: z.string(),
  correctAnswer: z.string(),
});
export const AnalyzeSkillTestResultsInputSchema = z.object({
    sectionScores: z.object({
        mcq: z.number(),
        logical: z.number(),
        programming: z.number(),
        debugging: z.number(),
    }),
    incorrectAnswers: z.array(IncorrectAnswerSchema).optional(),
});
export type AnalyzeSkillTestResultsInput = z.infer<typeof AnalyzeSkillTestResultsInputSchema>;

const AnswerAnalysisSchema = z.object({
    question: z.string(),
    userAnswer: z.string().optional(),
    isCorrect: z.boolean(),
    explanation: z.string().optional(),
});

export const AnalyzeSkillTestResultsOutputSchema = z.object({
    score: z.number().describe('The final score as a percentage (0-100).'),
    percentileRank: z.number().describe('A soft estimation of the user\'s percentile rank compared to other test-takers (0-100).'),
    overallFeedback: z.string().describe('A 1-2 sentence, encouraging summary of the user\'s performance.'),
    mcqScore: z.number().describe('The score for the Multiple-Choice Questions section as a percentage (0-100).'),
    logicScore: z.number().describe('The score for the Logical Reasoning section as a percentage (0-100).'),
    codeScore: z.number().describe('The score for the Programming section as a percentage (0-100).'),
    debugScore: z.number().describe('The score for the Debugging section as a percentage (0-100).'),
    strengths: z.string().describe('A concise summary of the user\'s strongest area (e.g., "Excellent problem-solving in logical reasoning puzzles.").'),
    areasToImprove: z.string().describe('A concise summary of the user\'s weakest area (e.g., "Needs more practice with array manipulation in JavaScript.").'),
    improvementSuggestions: z.string().describe('Actionable, high-level suggestions for the user to improve their skills.'),
    answeredQuestions: z.array(AnswerAnalysisSchema).describe('A detailed breakdown of each question answered. This should be derived from the incorrectAnswers input.'),
});
export type AnalyzeSkillTestResultsOutput = z.infer<typeof AnalyzeSkillTestResultsOutputSchema>;


// Dynamic Job Recommendations
export const DynamicJobRecommendationsInputSchema = z.object({
  careerGoal: z.string().describe("The user's stated career objective."),
  resumeSummary: z.string().optional().describe("A summary of the user's skills and experience, often derived from a resume analysis."),
});
export type DynamicJobRecommendationsInput = z.infer<typeof DynamicJobRecommendationsInputSchema>;

const JobPostingSchema = z.object({
  title: z.string().describe("The job title (e.g., 'Software Engineer Intern')."),
  company: z.string().describe("The name of the hiring company."),
  location: z.string().describe("The job location (e.g., 'Bengaluru, India')."),
  salary: z.string().describe("The estimated salary or stipend (e.g., '₹50,000/month', '₹12-15 LPA')."),
  description: z.string().describe("A brief, one-sentence summary of the role."),
  applicationUrl: z.string().url().describe("A direct URL to the job application page."),
});

export const DynamicJobRecommendationsOutputSchema = z.object({
  jobPostings: z.array(JobPostingSchema),
});
export type DynamicJobRecommendationsOutput = z.infer<typeof DynamicJobRecommendationsOutputSchema>;
