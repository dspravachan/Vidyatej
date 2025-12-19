
import type {
  GeneratePersonalizedCareerRoadmapOutput,
  GeneratePersonalizedCareerRoadmapInput,
} from '@/ai/flows/generate-personalized-career-roadmap';
import type {
  AIJobMatchingOutput,
} from '@/ai/flows/generate-ai-job-matching';
import type { FormData } from './constants';
import { z } from 'zod';

export type Roadmap = GeneratePersonalizedCareerRoadmapOutput;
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

// Resume Improvement Suggestions
export const ResumeImprovementSuggestionsInputSchema = z.object({
  fileDataUri: z
    .string()
    .describe(
      "A resume file, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ResumeImprovementSuggestionsInput = z.infer<
  typeof ResumeImprovementSuggestionsInputSchema
>;

export const ResumeImprovementSuggestionsOutputSchema = z.object({
  detected_role: z.string().describe("The specific job role inferred from the resume."),
  score: z.number().describe('The total score out of 10.0 based on the Vidyatej Standard rubric.'),
  rank_percentile: z.string().describe("The student's rank percentile based on the score (e.g., 'Top 20%')."),
  originality_score: z.string().describe("A qualitative score for originality (e.g., 'Generic', 'Highly Tailored')."),
  whats_good: z.array(z.string()).describe('A list of 2-3 specific strengths of the resume.'),
  to_improve: z.array(z.string()).describe('A list of 2-3 critical areas for improvement.'),
  ats_friendly: z.enum(['Yes', 'No']).describe("Whether the resume is considered ATS-friendly based on structure."),
  ats_notes: z.string().describe("A brief explanation for the ATS-friendly rating."),
  actionable_suggestions: z.array(z.string()).describe('A list of 3-4 concrete, actionable steps to improve the resume.'),
  role_specific_tips: z.array(z.string()).describe("A list of 2-3 tips specifically for the detected role."),
  final_summary: z.string().describe('A final, concise, and encouraging summary of the analysis.'),
});

export type ResumeImprovementSuggestionsOutput = z.infer<
  typeof ResumeImprovementSuggestionsOutputSchema
>;


// #################################################################
// SKILL FIT TEST - TYPES
// #################################################################

// Main input schema for the orchestrator flow
export const GenerateSkillTestInputSchema = z.object({
  careerGoal: z.string(),
  yearOfStudy: z.string(),
  skills: z.array(z.string()),
  salaryExpectation: z.string(),
});
export type GenerateSkillTestInput = z.infer<typeof GenerateSkillTestInputSchema>;


// Individual Question Schemas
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
  type: z.literal('mcq'),
});

export const LogicalReasoningQuestionSchema = z.object({
  id: z.string(),
  question: z.string(),
  options: z.object({
    A: z.string(),
    B: z.string(),
    C: z.string(),
    D: z.string(),
  }),
  answer: z.string(),
  type: z.literal('logicalReasoning'),
});

export const ProgrammingQuestionSchema = z.object({
  id: z.string(),
  question: z.string(),
  code: z.string().optional(),
  language: z.string().optional(),
  answer: z.string(),
  type: z.literal('programming'),
});

export const DebuggingQuestionSchema = z.object({
  id: z.string(),
  question: z.string(),
  code: z.string(),
  language: z.string().optional(),
  answer: z.string(),
  type: z.literal('debugging'),
});

// Output schema for the orchestrator flow
export const GenerateSkillTestOutputSchema = z.object({
  mcqs: z.array(McqQuestionSchema),
  logicalReasoning: z.array(LogicalReasoningQuestionSchema),
  programming: z.array(ProgrammingQuestionSchema),
  debugging: z.array(DebuggingQuestionSchema),
});
export type GenerateSkillTestOutput = z.infer<typeof GenerateSkillTestOutputSchema>;

// A generic question type for the UI
const BaseQuestionSchema = z.union([
    McqQuestionSchema,
    LogicalReasoningQuestionSchema,
    ProgrammingQuestionSchema,
    DebuggingQuestionSchema
]);
export type Question = z.infer<typeof BaseQuestionSchema>;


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
    score: z.number().describe('The final score as a percentage (0-100), calculated as a weighted average: Programming (40%), Debugging (25%), MCQ (20%), Logical Reasoning (15%).'),
    percentileRank: z.number().describe('A soft estimation of the user\'s percentile rank compared to other test-takers (0-100), based on the overall score.'),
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
