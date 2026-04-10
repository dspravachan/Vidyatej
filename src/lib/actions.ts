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
 */
async function withRetry<T>(fn: () => Promise<T>, retries = 3, delay = 10000): Promise<T> {
  try {
    return await fn();
  } catch (error: any) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`AI Flow Attempt Failed. Error Detail:`, error);
    
    const isRateLimit = errorMessage.includes('429') || errorMessage.toLowerCase().includes('too many requests');
    const isOverloaded = errorMessage.includes('503') || errorMessage.toLowerCase().includes('overloaded');
    
    const isTransient = isRateLimit || isOverloaded;

    if (isTransient && retries > 0) {
      const actualDelay = isRateLimit ? delay * 2 : delay;
      console.warn(`Retrying AI flow due to ${isRateLimit ? 'Rate Limit' : 'Overload'}... (${retries} retries left). Waiting ${actualDelay}ms`);
      await new Promise((resolve) => setTimeout(resolve, actualDelay));
      return withRetry(fn, retries - 1, actualDelay);
    }
    throw error;
  }
}

// --- PRIORITY AI FEATURES (API ENABLED) ---

export async function analyzeSkillGapsAction(
  input: AnalyzeSkillGapsInput
): Promise<ServerActionResponse<AnalyzeSkillGapsOutput>> {
  try {
    console.log('Action: analyzeSkillGaps starting...');
    const data = await withRetry(() => analyzeSkillGaps(input));
    return { data };
  } catch (error) {
    console.error('analyzeSkillGapsAction Error:', error);
    return { error: error instanceof Error ? error.message : 'An unknown error occurred during skill gap analysis.' };
  }
}

export async function generateCareerRoadmapAction(
  input: GenerateCareerRoadmapInput
): Promise<ServerActionResponse<GenerateCareerRoadmapOutput>> {
    try {
        console.log('Action: generateCareerRoadmap starting...');
        const data = await withRetry(() => generateCareerRoadmap(input));
        return { data };
    } catch (error) {
        console.error('generateCareerRoadmapAction Error:', error);
        return { error: error instanceof Error ? error.message: 'An unknown error occurred during roadmap generation.' };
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
    
    return { data };
  } catch (error) {
    console.error('resumeImprovementSuggestionsAction Error:', error);
    return { error: error instanceof Error ? error.message : 'An unknown error occurred during resume analysis.' };
  }
}

export async function getDynamicJobRecommendationsAction(
  input: DynamicJobRecommendationsInput
): Promise<ServerActionResponse<DynamicJobRecommendationsOutput>> {
  try {
    console.log('Action: getDynamicJobRecommendations starting...');
    const data = await withRetry(() => getDynamicJobRecommendations(input));
    return { data };
  } catch (error) {
    console.error('getDynamicJobRecommendationsAction Error:', error);
    return { error: error instanceof Error ? error.message : 'An unknown error occurred while finding job matches.' };
  }
}

// --- STATIC UTILITY FEATURES (NO API USED - SAVING QUOTA) ---

/**
 * Returns a static set of practice questions to save AI API quota.
 */
export async function generateSkillTestAction(
    input: GenerateSkillTestInput
): Promise<ServerActionResponse<GenerateSkillTestOutput>> {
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

    return { data: { questions: questions.sort(() => Math.random() - 0.5) as any } };
}

/**
 * Calculates a quantitative result locally without calling the AI API.
 */
export async function analyzeSkillTestResultsAction(
    input: AnalyzeSkillTestResultsInput
): Promise<ServerActionResponse<AnalyzeSkillTestResultsOutput>> {
    const { sectionScores } = input;
    const avgScore = (sectionScores.mcq + sectionScores.logical + sectionScores.programming + sectionScores.debugging) / 4;
    
    let percentile = 0;
    let feedback = "";
    if (avgScore > 90) { percentile = 95; feedback = "Excellent work! You have a strong grasp of the fundamentals and logical reasoning."; }
    else if (avgScore > 75) { percentile = 82; feedback = "Great performance. You are well on your way to becoming job-ready."; }
    else if (avgScore > 50) { percentile = 65; feedback = "Good effort. Focusing on your weak areas will significantly boost your profile."; }
    else { percentile = 30; feedback = "Keep practicing. Focus on strengthening your core programming concepts."; }

    return {
        data: {
            score: avgScore,
            percentileRank: percentile,
            overallFeedback: feedback,
            strengths: sectionScores.programming > sectionScores.mcq ? "Programming & Problem Solving" : "Theoretical Knowledge",
            areasToImprove: sectionScores.debugging < 50 ? "Debugging & Logic" : "Technical Depth",
            improvementSuggestions: "Practice more on platform-specific challenges and review common data structures.",
            mcqScore: sectionScores.mcq,
            logicScore: sectionScores.logical,
            codeScore: sectionScores.programming,
            debugScore: sectionScores.debugging,
            answeredQuestions: []
        }
    };
}
