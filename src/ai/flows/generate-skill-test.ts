'use server';

/**
 * @fileOverview Generates a practical skill test with a mix of question types based on user's career goal and selected skills.
 *
 * - generateSkillTest - A function that generates a skill test.
 */

import {ai} from '@/ai/genkit';
import { GenerateSkillTestInputSchema, GenerateSkillTestOutputSchema, type GenerateSkillTestInput, type GenerateSkillTestOutput } from '@/lib/types';


export async function generateSkillTest(input: GenerateSkillTestInput): Promise<GenerateSkillTestOutput> {
  return generateSkillTestFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSkillTestPrompt',
  input: {schema: GenerateSkillTestInputSchema},
  output: {schema: GenerateSkillTestOutputSchema},
  config: {
    response: {
      format: 'json',
    },
  },
  prompt: `You are an expert exam question generator for technical roles. Your task is to create a 15-question skill assessment test tailored to the user's profile.

  **User Profile:**
  - **Skills to Test:** {{{skills}}}
  - **Expected Salary:** {{{salaryExpectation}}}

  **Instructions:**
  1.  **Generate Exactly 15 Questions** based on the specified skills.
  2.  **Question Distribution:**
      - 3 Multiple-Choice Questions (mcqs)
      - 3 Logical Reasoning questions (logicalReasoning)
      - 5 Programming questions (programming)
      - 4 Debugging questions (debugging)
  3.  **Adjust Difficulty:**
      - For salary ranges '<10 LPA', generate 'Easy' to 'Medium' questions.
      - For '10-20 LPA', generate 'Medium' questions.
      - For '>20 LPA', generate 'Medium' to 'Hard' questions.
  4.  **Content Relevance:** All questions must be relevant to the user's chosen **Skills**. For programming and debugging questions, use appropriate languages (e.g., Python for Data Science, JavaScript for Web Dev).
  5.  **Format:**
      - **MCQ/Logic:** Must include an 'options' map (e.g., {"A": "Option 1", "B": "Option 2"}) and a correct 'answer' key (e.g., "B").
      - **Programming:** Provide a clear problem statement in 'question' and starter code in 'code'. The 'answer' should be the expected output or a reference solution.
      - **Debug:** Provide a buggy code snippet in 'code'. The 'question' should ask the user to find and fix it. The 'answer' should be the corrected code.
      - **ID:** Each question must have a unique 'id' (e.g., "mcq-1", "prog-3").

  Return ONLY the specified JSON object.`,
});

const generateSkillTestFlow = ai.defineFlow(
  {
    name: 'generateSkillTestFlow',
    inputSchema: GenerateSkillTestInputSchema,
    outputSchema: GenerateSkillTestOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
