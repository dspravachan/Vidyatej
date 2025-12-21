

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
  phase: z.string().describe("The name of the phase (e.g., 'Phase 1: Foundation')."),
  duration: z.string().describe("The estimated duration of the phase (e.g., 'Months 1-3')."),
  tasks: z.array(z.string()).describe("A list of specific tasks to accomplish during this phase."),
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
  companyLogoUrl: z.string().url().optional().nullable().describe("A URL to the company's logo. Can be null if not found."),
});

export const DynamicJobRecommendationsOutputSchema = z.object({
  jobPostings: z.array(JobPostingSchema),
});
export type DynamicJobRecommendationsOutput = z.infer<typeof DynamicJobRecommendationsOutputSchema>;

// Generate Skill Test
export const GenerateSkillTestInputSchema = z.object({
  skills: z.array(z.string()).min(1).describe("A list of skills to generate the test for."),
  salaryExpectation: z.string().describe("The user's salary expectation, which determines the test difficulty."),
  careerGoal: z.string(),
  yearOfStudy: z.string(),
});
export type GenerateSkillTestInput = z.infer<typeof GenerateSkillTestInputSchema>;

const QuestionSchema = z.object({
  id: z.string().describe("A unique identifier for the question (e.g., 'mcq-1')."),
  question: z.string().describe("The text of the question."),
  type: z.enum(['mcq', 'logic', 'programming', 'debug']).describe("The type of the question."),
  answer: z.string().describe("The correct answer."),
  options: z.record(z.string()).optional().describe("An object of options for MCQ and logic questions, with keys 'A', 'B', 'C', 'D'."),
  code: z.string().optional().describe("A code snippet for programming and debugging questions."),
  language: z.string().optional().describe("The programming language for code-based questions (e.g., 'python', 'javascript')."),
});
export type Question = z.infer<typeof QuestionSchema>;

export const GenerateSkillTestOutputSchema = z.object({
    questions: z.array(QuestionSchema),
});
export type GenerateSkillTestOutput = z.infer<typeof GenerateSkillTestOutputSchema>;


// Analyze Skill Test Results
const SectionScoresSchema = z.object({
    mcq: z.number().min(0).max(100),
    logical: z.number().min(0).max(100),
    programming: z.number().min(0).max(100),
    debugging: z.number().min(0).max(100),
});

const IncorrectAnswerSchema = z.object({
    question: z.string(),
    yourAnswer: z.string(),
    correctAnswer: z.string(),
});

export const AnalyzeSkillTestResultsInputSchema = z.object({
    sectionScores: SectionScoresSchema.describe("The user's scores for each section, as a percentage."),
    incorrectAnswers: z.array(IncorrectAnswerSchema).optional().describe("A list of questions the user answered incorrectly."),
});
export type AnalyzeSkillTestResultsInput = z.infer<typeof AnalyzeSkillTestResultsInputSchema>;

const AnsweredQuestionAnalysisSchema = z.object({
    question: z.string(),
    isCorrect: z.boolean(),
    explanation: z.string().optional(),
});

export const AnalyzeSkillTestResultsOutputSchema = z.object({
    score: z.number().describe("The final weighted overall score."),
    percentileRank: z.number().describe("The estimated percentile rank."),
    overallFeedback: z.string().describe("A concise summary of the user's performance."),
    strengths: z.string().describe("The user's strongest area."),
    areasToImprove: z.string().describe("The user's weakest area."),
    improvementSuggestions: z.string().describe("Actionable tips for improvement."),
    answeredQuestions: z.array(AnsweredQuestionAnalysisSchema).optional().describe("Analysis for each incorrectly answered question."),
    // Raw scores passed through from input
    mcqScore: z.number(),
    logicScore: z.number(),
    codeScore: z.number(),
    debugScore: z.number(),
});
export type AnalyzeSkillTestResultsOutput = z.infer<typeof AnalyzeSkillTestResultsOutputSchema>;
