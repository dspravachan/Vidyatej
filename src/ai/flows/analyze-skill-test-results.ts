'use server';

/**
 * @fileOverview Analyzes the results of a skill test, providing detailed feedback, scores, and improvement areas.
 */

import {ai} from '@/ai/genkit';
import { AnalyzeSkillTestResultsInputSchema, AnalyzeSkillTestResultsOutputSchema, type AnalyzeSkillTestResultsInput, type AnalyzeSkillTestResultsOutput } from '@/lib/types';

export async function analyzeSkillTestResults(input: AnalyzeSkillTestResultsInput): Promise<AnalyzeSkillTestResultsOutput> {
  return analyzeSkillTestResultsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSkillTestResultsPrompt',
  input: {schema: AnalyzeSkillTestResultsInputSchema},
  output: {schema: AnalyzeSkillTestResultsOutputSchema},
  prompt: `You are an expert AI tutor and test evaluator. Your task is to provide a comprehensive analysis of a user's skill test results. Be encouraging but also direct and clear.

  **User Profile & Test Context:**
  - **Skills Tested:** {{{skills}}}
  - **Salary Expectation:** {{{salaryExpectation}}}
  - **Questions & User's Answers:** You will be provided with the questions and the user's answers.

  **Analysis & Feedback Instructions:**

  1.  **Answer Evaluation:**
      *   Go through each question one by one.
      *   Compare the \`userAnswer\` to the correct \`answer\` for each question.
      *   For coding questions, allow for minor syntax differences if the logic is correct. For MCQs and logic, be strict.
      *   Create an \`answeredQuestions\` array. For each question, determine if it \`isCorrect\`. If incorrect, provide a brief \`explanation\`.

  2.  **Scoring:**
      *   **Section Scores:** Calculate the percentage score for each category: \`mcqScore\`, \`logicScore\`, \`codeScore\`, and \`debugScore\`.
      *   **Overall Score:** Calculate the final weighted \`score\` (out of 100). The weights are: Programming (40%), Debugging (25%), MCQ (20%), Logical Reasoning (15%).

  3.  **Ranking:**
      *   **Percentile Rank:** Estimate a \`percentileRank\` (0-100). This is a soft estimate based on the overall score and the difficulty implied by the salary expectation. A high salary expectation with a low score should result in a lower percentile. A low salary expectation with a high score should be a high percentile.
        *   Score > 90: 90-99th percentile
        *   Score 75-89: 70-89th percentile
        *   Score 50-74: 40-69th percentile
        *   Score < 50: 0-39th percentile

  4.  **Qualitative Feedback:**
      *   **Overall Feedback:** Write a concise (1-2 sentences), encouraging summary of the user's performance.
      *   **Strengths:** Identify the category or topic where the user performed best. Be specific (e.g., "Strong performance in logical reasoning puzzles.").
      *   **Areas to Improve:** Identify the category or topic where the user struggled most. Be specific (e.g., "Needs significant practice with array manipulation in programming questions.").
      *   **Improvement Suggestions:** Provide a few actionable, high-level tips for the user to improve their weak areas.

  **Output Format:**
  *   You MUST return ONLY the specified JSON object defined in the output schema.
  *   Ensure all numeric score fields are populated.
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
    return output!;
  }
);
