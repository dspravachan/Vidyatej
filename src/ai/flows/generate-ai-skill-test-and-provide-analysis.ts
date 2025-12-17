'use server';

/**
 * @fileOverview Generates a practical test based on user skills and provides a detailed analysis of the results.
 *
 * - generateSkillTestAndProvideAnalysis - A function that generates the skill test and provides analysis.
 * - SkillTestInput - The input type for the generateSkillTestAndProvideAnalysis function.
 * - SkillTestOutput - The return type for the generateSkillTestAndProvideAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SkillTestInputSchema = z.object({
  userSkills: z
    .string()
    .describe('A comma-separated list of skills the user wants to be tested on.'),
  testType: z
    .string()
    .describe('The type of test to generate (e.g., coding, data analysis, project management).'),
  difficulty: z
    .string()
    .describe('The difficulty level of the test (e.g., beginner, intermediate, advanced).'),
});

export type SkillTestInput = z.infer<typeof SkillTestInputSchema>;

const SkillTestOutputSchema = z.object({
  testQuestions: z.string().describe('The generated test questions.'),
  analysisReport: z
    .string()
    .describe('A detailed report on the user\'s strengths and weaknesses based on the test results.'),
  suggestions: z
    .string()
    .describe('Actionable suggestions for improvement based on the test analysis.'),
});

export type SkillTestOutput = z.infer<typeof SkillTestOutputSchema>;

export async function generateSkillTestAndProvideAnalysis(
  input: SkillTestInput
): Promise<SkillTestOutput> {
  return generateSkillTestAndProvideAnalysisFlow(input);
}

const skillTestPrompt = ai.definePrompt({
  name: 'skillTestPrompt',
  input: {schema: SkillTestInputSchema},
  output: {schema: SkillTestOutputSchema},
  prompt: `You are an expert test generator and skill analyst. Generate a practical test based on the user's specified skills, test type, and difficulty level. After the user completes the test, analyze their performance and provide a detailed report on their strengths and weaknesses, along with actionable suggestions for improvement.

User Skills: {{{userSkills}}}
Test Type: {{{testType}}}
Difficulty: {{{difficulty}}}

Test Questions:`,
});

const analysisReportPrompt = ai.definePrompt({
  name: 'analysisReportPrompt',
  input: {schema: SkillTestInputSchema.extend({testAnswers: z.string()})},
  output: {schema: SkillTestOutputSchema},
  prompt: `You are an expert skill analyst. Analyze the user's test answers and provide a detailed report on their strengths and weaknesses, along with actionable suggestions for improvement.

User Skills: {{{userSkills}}}
Test Type: {{{testType}}}
Difficulty: {{{difficulty}}}
Test Answers: {{{testAnswers}}}

Analysis Report:`,
});

const generateSkillTestAndProvideAnalysisFlow = ai.defineFlow(
  {
    name: 'generateSkillTestAndProvideAnalysisFlow',
    inputSchema: SkillTestInputSchema,
    outputSchema: SkillTestOutputSchema,
  },
  async input => {
    const {output: testOutput} = await skillTestPrompt(input);

    // Placeholder for user taking the test and providing answers.
    // In a real application, this would involve a UI where the user answers the questions.
    const testAnswers = ""; // Assume user provides test answers here.

    const {output: analysisOutput} = await analysisReportPrompt({
      ...input,
      testAnswers,
    });

    return {
      testQuestions: testOutput?.testQuestions ?? 'Error: No test questions generated.',
      analysisReport: analysisOutput?.analysisReport ?? 'Error: No analysis report generated.',
      suggestions: analysisOutput?.suggestions ?? 'Error: No suggestions generated.',
    };
  }
);
