
'use server';

/**
 * @fileOverview Analyzes the results of a skill test, providing detailed feedback, scores, and improvement areas.
 */

import {ai} from '@/ai/genkit';
import { AnalyzeSkillTestResultsInputSchema, AnalyzeSkillTestResultsOutputSchema, type AnalyzeSkillTestResultsInput, type AnalyzeSkillTestResultsOutput } from '@/lib/types';

export async function analyzeSkillTestResults(input: AnalyzeSkillTestResultsInput): Promise<AnalyzeSkillTestResultsOutput> {
  // Directly call the flow since this is a server-side function
  return analyzeSkillTestResultsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSkillTestResultsPrompt',
  input: {schema: AnalyzeSkillTestResultsInputSchema},
  output: {schema: AnalyzeSkillTestResultsOutputSchema},
  prompt: `You are an expert AI tutor and test evaluator. Your task is to provide a comprehensive, qualitative analysis of a user's skill test results based on the scores and incorrect answers they provide. DO NOT recalculate scores or invent new ones. Your entire analysis should be based on the data provided.

  **User's Performance Data:**
  - **Section Scores (0-100):**
    - MCQ: {{{sectionScores.mcq}}}
    - Logical Reasoning: {{{sectionScores.logical}}}
    - Programming: {{{sectionScores.programming}}}
    - Debugging: {{{sectionScores.debugging}}}
  - **Incorrect Answers:**
    {{#if incorrectAnswers}}
      {{#each incorrectAnswers}}
      - Question: "{{this.question}}"
        - User's Answer: {{this.yourAnswer}}
        - Correct Answer: {{this.correctAnswer}}
      {{/each}}
    {{else}}
      No incorrect answers were provided. The user answered everything correctly.
    {{/if}}

  **Your Task (Generate Qualitative Feedback):**

  1.  **Calculate Weighted Overall Score:**
      *   Calculate a final weighted \`score\` (out of 100). The weights are: Programming (40%), Debugging (25%), MCQ (20%), Logical Reasoning (15%).

  2.  **Estimate Percentile Rank:**
      *   Estimate a \`percentileRank\` (0-100) based on the overall score you just calculated.
        *   Score > 90: 90-99th percentile
        *   Score 75-89: 70-89th percentile
        *   Score 50-74: 40-69th percentile
        *   Score < 50: 0-39th percentile

  3.  **Generate Qualitative Feedback:**
      *   **Overall Feedback:** Write a concise (1-2 sentences), encouraging summary of the user's performance.
      *   **Strengths:** Identify the category with the highest score. Be specific and positive (e.g., "Strong performance in logical reasoning puzzles."). If all scores are high, praise the overall solid performance.
      *   **Areas to Improve:** Identify the category with the lowest score. Be specific and constructive (e.g., "Needs practice with array manipulation in programming questions."). If all scores are low, focus on the most foundational area.
      *   **Improvement Suggestions:** Provide a few actionable, high-level tips for the user to improve their weak areas.
      *   **Answered Questions Analysis:** For each incorrect answer provided in the input, create an object for the \`answeredQuestions\` array. Set \`isCorrect\` to false and write a brief, helpful \`explanation\` of why the answer was incorrect and what the correct concept is. If no incorrect answers were provided, this array should be empty.

  **Output Format:**
  *   You MUST return ONLY the specified JSON object defined in the output schema.
  *   Ensure all fields are populated correctly based on the data and instructions.
  `,
});

const analyzeSkillTestResultsFlow = ai.defineFlow(
  {
    name: 'analyzeSkillTestResultsFlow',
    inputSchema: AnalyzeSkillTestResultsInputSchema,
    outputSchema: AnalyzeSkillTestResultsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);

    if (!output) {
      throw new Error("AI analysis failed to produce an output.");
    }
    
    // Pass the raw scores from input directly to the output, as the AI is only for qualitative feedback.
    return {
      ...output,
      mcqScore: input.sectionScores.mcq,
      logicScore: input.sectionScores.logical,
      codeScore: input.sectionScores.programming,
      debugScore: input.sectionScores.debugging,
    };
  }
);
