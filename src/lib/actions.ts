
'use server';

import { analyzeSkillGaps } from '@/ai/flows/skill-gap-analysis';
import { generateCareerRoadmap } from '@/ai/flows/generate-career-roadmap';
import { getDynamicJobRecommendations } from '@/ai/flows/dynamic-job-recommendations';
import { resumeImprovementSuggestions } from '@/ai/flows/resume-improvement-suggestions';
import { extractTextFromResume } from '@/ai/flows/extract-text-from-resume';
import { 
  type ServerActionResponse,
  type AnalyzeSkillGapsInput,
  type AnalyzeSkillGapsOutput,
  type GenerateCareerRoadmapInput,
  type GenerateCareerRoadmapOutput,
  type DynamicJobRecommendationsInput,
  type DynamicJobRecommendationsOutput,
  type ResumeImprovementSuggestionsOutput,
  type ExtractTextFromResumeInput,
  type GenerateSkillTestInput,
  type GenerateSkillTestOutput,
  type AnalyzeSkillTestResultsInput,
  type AnalyzeSkillTestResultsOutput,
  type ResumeImprovementSuggestionsInput
} from './types';

/**
 * A helper function to retry AI flow calls in case of transient service errors (503, 429).
 * Optimized for Next.js 15 timeout windows.
 */
async function withRetry<T>(fn: () => Promise<T>, retries = 3, delay = 12000): Promise<T> {
  try {
    return await fn();
  } catch (error: any) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`AI Action Attempt Failed:`, errorMessage);
    
    // Detect rate limits (429) or temporary overloads (503)
    const isRateLimit = errorMessage.includes('429') || errorMessage.toLowerCase().includes('too many requests');
    const isOverloaded = errorMessage.includes('503') || 
                         errorMessage.toLowerCase().includes('overloaded') || 
                         errorMessage.toLowerCase().includes('high demand') ||
                         errorMessage.toLowerCase().includes('service unavailable');
    
    const isTransient = isRateLimit || isOverloaded;

    if (isTransient && retries > 0) {
      // Longer delay for 503/high-demand to allow the model to breathe
      const actualDelay = isOverloaded ? delay * 1.5 : delay;
      console.warn(`Retrying action due to transient error... (${retries} left). Waiting ${actualDelay}ms`);
      await new Promise((resolve) => setTimeout(resolve, actualDelay));
      return withRetry(fn, retries - 1, actualDelay);
    }
    throw error;
  }
}

/**
 * Cleans an object for serialization, removing undefined values.
 */
function serialize<T>(data: T): T {
  return JSON.parse(JSON.stringify(data));
}

// --- CORE AI ACTIONS ---

export async function analyzeSkillGapsAction(
  input: AnalyzeSkillGapsInput
): Promise<ServerActionResponse<AnalyzeSkillGapsOutput>> {
  try {
    console.log('Action: analyzeSkillGaps starting...');
    const data = await withRetry(() => analyzeSkillGaps(input));
    return serialize({ data });
  } catch (error) {
    console.error('analyzeSkillGapsAction Error:', error);
    return serialize({ error: error instanceof Error ? error.message : 'An unknown error occurred during skill gap analysis.' });
  }
}

export async function generateCareerRoadmapAction(
  input: GenerateCareerRoadmapInput
): Promise<ServerActionResponse<GenerateCareerRoadmapOutput>> {
    try {
        console.log('Action: generateCareerRoadmap starting...');
        const data = await withRetry(() => generateCareerRoadmap(input));
        return serialize({ data });
    } catch (error) {
        console.error('generateCareerRoadmapAction Error:', error);
        return serialize({ error: error instanceof Error ? error.message: 'An unknown error occurred during roadmap generation.' });
    }
}

export async function resumeImprovementSuggestionsAction(
  input: ExtractTextFromResumeInput
): Promise<ServerActionResponse<ResumeImprovementSuggestionsOutput>> {
  try {
    console.log('Action: resumeAnalysis starting (Step 1: OCR)...');
    const textExtractionOutput = await withRetry(() => extractTextFromResume(input));
    if (!textExtractionOutput.resumeText) {
        throw new Error('Failed to extract text from resume document.');
    }
    
    console.log('Action: resumeAnalysis starting (Step 2: AI Feedback)...');
    const analysisInput: ResumeImprovementSuggestionsInput = {
        resumeText: textExtractionOutput.resumeText
    };
    const data = await withRetry(() => resumeImprovementSuggestions(analysisInput));
    
    return serialize({ data });
  } catch (error) {
    console.error('resumeImprovementSuggestionsAction Error:', error);
    return serialize({ error: error instanceof Error ? error.message : 'An unknown error occurred during resume analysis.' });
  }
}

export async function getDynamicJobRecommendationsAction(
  input: DynamicJobRecommendationsInput
): Promise<ServerActionResponse<DynamicJobRecommendationsOutput>> {
  try {
    console.log('Action: getDynamicJobRecommendations starting...');
    const data = await withRetry(() => getDynamicJobRecommendations(input));
    return serialize({ data });
  } catch (error) {
    console.error('getDynamicJobRecommendationsAction Error:', error);
    return serialize({ error: error instanceof Error ? error.message : 'An unknown error occurred while finding job matches.' });
  }
}

// --- STATIC UTILITY ACTIONS (Quota-Saving) ---

export async function generateSkillTestAction(
    input: GenerateSkillTestInput
): Promise<ServerActionResponse<GenerateSkillTestOutput>> {
    // Static practice questions to save API quota
    const questions = [
        { id: "mcq-1", type: "mcq", question: "Which data structure follows the Last-In-First-Out (LIFO) principle?", options: { A: "Queue", B: "Stack", C: "Linked List", D: "Tree" }, answer: "B" },
        { id: "mcq-2", type: "mcq", question: "What does HTML stand for?", options: { A: "Hyperlinks and Text Markup Language", B: "Hyper Text Markup Language", C: "Home Tool Markup Language", D: "Hyper Tool Multi Language" }, answer: "B" },
        { id: "mcq-3", type: "mcq", question: "Which of these is NOT a Javascript framework?", options: { A: "React", B: "Angular", C: "Django", D: "Vue" }, answer: "C" },
        { id: "logic-1", type: "logic", question: "If 'BOOK' is coded as '26611', how is 'PEN' coded?", options: { A: "16514", B: "11514", C: "16511", D: "16614" }, answer: "A" },
        { id: "logic-2", type: "logic", question: "Which number comes next in the sequence: 2, 6, 12, 20, 30, ...?", options: { A: "40", B: "42", C: "44", D: "46" }, answer: "B" },
        { id: "prog-1", type: "programming", question: "Write a function to check if a string is a palindrome.", code: "def is_palindrome(s):\n    # complete code\n    pass", language: "python", answer: "return s == s[::-1]" },
        { id: "prog-2", type: "programming", question: "Find the maximum number in an array.", code: "function findMax(arr) {\n    // your code\n}", language: "javascript", answer: "return Math.max(...arr);" },
        { id: "debug-1", type: "debug", question: "Fix the loop to correctly sum numbers from 1 to n.", code: "def sum_n(n):\n    total = 0\n    for i in range(n):\n        total += i\n    return total", language: "python", answer: "range(1, n + 1)" },
        { id: "debug-2", type: "debug", question: "Correct the infinite loop.", code: "let i = 0;\nwhile(i < 10) {\n    console.log(i);\n}", language: "javascript", answer: "i++" }
    ];

    return serialize({ data: { questions: questions.sort(() => Math.random() - 0.5) as any } });
}

export async function analyzeSkillTestResultsAction(
    input: AnalyzeSkillTestResultsInput
): Promise<ServerActionResponse<AnalyzeSkillTestResultsOutput>> {
    const { sectionScores } = input;
    const avgScore = (sectionScores.mcq + sectionScores.logical + sectionScores.programming + sectionScores.debugging) / 4;
    
    let percentile = 0;
    let feedback = "";
    if (avgScore > 90) { percentile = 95; feedback = "Excellent work! You have a strong grasp of the fundamentals."; }
    else if (avgScore > 75) { percentile = 82; feedback = "Great performance. You are well on your way."; }
    else if (avgScore > 50) { percentile = 65; feedback = "Good effort. Focus on weak areas."; }
    else { percentile = 30; feedback = "Keep practicing core concepts."; }

    return serialize({
        data: {
            score: avgScore,
            percentileRank: percentile,
            overallFeedback: feedback,
            strengths: sectionScores.programming > sectionScores.mcq ? "Problem Solving" : "Theoretical Knowledge",
            areasToImprove: sectionScores.debugging < 50 ? "Debugging" : "Technical Depth",
            improvementSuggestions: "Practice more on platform-specific challenges.",
            mcqScore: sectionScores.mcq,
            logicScore: sectionScores.logical,
            codeScore: sectionScores.programming,
            debugScore: sectionScores.debugging,
            answeredQuestions: []
        }
    });
}
