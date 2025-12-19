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
  prompt: `You are an expert AI tutor. Your task is to analyze a user's skill test results and provide detailed, constructive feedback.

  **User Profile & Test Context:**
  - **Skills Tested:** {{{skills}}}
  - **Salary Expectation:** {{{salaryExpectation}}}
  - **Questions & User Answers:** {{{JSON.stringify ({"questions": questions, "userAnswers": userAnswers})}}}

  **Instructions:**
  1.  **Evaluate Each Answer:**
      - Compare each \`userAnswer\` to the correct \`answer\` for each question. Be mindful of minor variations in code formatting for programming/debugging questions, but strict for MCQs.
      - For every **incorrect** answer, provide a concise but clear **explanation** of why the user's answer was wrong and what the correct concept is.

  2.  **Calculate Scores:**
      - **Overall Score:** Calculate the final percentage of correct answers.
      - **Category Scores:** Calculate the percentage score for each category (mcqs, logicalReasoning, programming, debugging).

  3.  **Generate Feedback:**
      - **Overall Feedback:** Write a brief, encouraging summary of the user's performance. Mention their strengths and acknowledge areas for growth.
      - **Improvement Areas:** Identify the top 2-3 specific topics or concepts where the user struggled the most, based on their incorrect answers. This should be actionable (e.g., "Focus on array manipulation in JavaScript," "Review Big-O notation for algorithms").

  4.  **Structure the Output:**
      - Separate the analyzed questions into \`correctAnswers\` and \`incorrectAnswers\` arrays.
      - For \`incorrectAnswers\`, you MUST include the \`explanation\`.
      - Fill all fields in the output schema accurately.

  Return ONLY the specified JSON object.`,
});

const analyzeSkillTestResultsFlow = ai.defineFlow(
  {
    name: 'analyzeSkillTestResultsFlow',
    inputSchema: AnalyzeSkillTestResultsInputSchema,
    outputSchema: AnalyzeSkillTestResultsOutputSchema,
  },
  async input => {
    // Genkit's stringify helper doesn't exist, we need to do it manually.
    const modifiedInput = {...input, "JSON": JSON};

    const {output} = await prompt(modifiedInput);
    return output!;
  }
);
