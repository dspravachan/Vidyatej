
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
  - **Skills to Test:** {{{skills}}}
  - **Expected Salary:** {{{salaryExpectation}}}

  **Instructions:**
  1.  **Generate Exactly 15 Questions** based on the specified skills. Return them in a single array named "questions".
  2.  **Question Distribution:** Create a good mix of the following question 'type's:
      - 3 'mcq' (Multiple-Choice Questions)
      - 3 'logic' (Logical Reasoning questions)
      - 5 'programming' (Programming challenges)
      - 4 'debug' (Debugging problems)
  3.  **Adjust Difficulty:**
      - For salary ranges '< ₹12 LPA', generate 'Easy' to 'Medium' questions.
      - For '₹12-20 LPA', generate 'Medium' questions.
      - For '₹20+ LPA', generate 'Medium' to 'Hard' questions.
  4.  **Content Relevance:** All questions must be relevant to the user's chosen **Skills**. For programming and debugging questions, use appropriate languages (e.g., Python for Data Science, JavaScript for Web Dev) and specify the 'language'.
  5.  **Format Rules (Very Important):**
      - Each question MUST have a unique 'id' (e.g., "mcq-1", "prog-3"), a 'question' text, a correct 'answer', and a 'type'.
      - For 'mcq' and 'logic' types, you MUST include an 'options' object with keys "A", "B", "C", "D".
      - For 'programming' and 'debug' types, you MUST include a 'code' snippet and a 'language' string. Do NOT include an 'options' field for these types.
      - The 'answer' for 'debug' questions should be the complete, corrected code snippet.

  Return ONLY the specified JSON object containing the "questions" array.`,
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

    // Shuffle the questions for a better user experience
    const allQuestions = output.questions;
    for (let i = allQuestions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [allQuestions[i], allQuestions[j]] = [allQuestions[j], allQuestions[i]];
    }

    return { questions: allQuestions };
  }
);
