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
  prompt: `You are an expert exam question generator for technical roles. Your task is to create a 15-question skill assessment test tailored to the user's profile.

  **User Profile:**
  - **Career Goal:** {{{careerGoal}}}
  - **Year of Study:** {{{yearOfStudy}}}
  - **Skills to Test:**
    {{#each skills}}
    - {{this}}
    {{/each}}
  - **Expected Salary:** {{{salaryExpectation}}}

  **Instructions:**
  1.  **Generate Exactly 15 Questions** based on the specified skills.
  2.  **Question Distribution:** Populate the following four arrays in the output object:
      - 3 'mcq' (Multiple-Choice Questions) in the 'mcqs' array.
      - 3 'logicalReasoning' questions in the 'logicalReasoning' array.
      - 5 'programming' challenges in the 'programming' array.
      - 4 'debugging' problems in the 'debugging' array.
  3.  **Adjust Difficulty:** Calibrate difficulty based on Year of Study and Salary Expectation.
  4.  **Content Relevance:** All questions must be relevant to the user's chosen **Skills** in the context of their **Career Goal**. For programming and debugging questions, use appropriate languages (e.g., Python for Data Science, JavaScript for Web Dev) and specify the 'language'.
  5.  **Format Rules (Very Important):**
      - Each question MUST have a unique 'id' (e.g., "mcq-1", "prog-3"), a 'question' text, a correct 'answer', and a 'type'.
      - For 'mcq' and 'logicalReasoning' types, you MUST include an 'options' object with keys "A", "B", "C", "D".
      - For 'programming' and 'debugging' types, you MUST include a 'code' snippet. Do NOT include an 'options' field for these types.
      - The 'answer' for 'debugging' questions should be the complete, corrected code snippet.

  Return ONLY the specified JSON object with the four populated arrays.`,
});

const generateSkillTestFlow = ai.defineFlow(
  {
    name: 'generateSkillTestFlow',
    inputSchema: GenerateSkillTestInputSchema,
    outputSchema: GenerateSkillTestOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error("Failed to generate skill test from the AI model.");
    }
    return output;
  }
);
