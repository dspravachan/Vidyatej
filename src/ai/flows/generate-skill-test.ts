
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
  prompt: `You are an expert exam question generator for technical roles. Your task is to create a 15-question skill assessment test tailored to the user's profile. You must use the user's full context to generate the most relevant and appropriately difficult questions.

  **User Profile:**
  - **Career Goal:** {{{careerGoal}}}
  - **Year of Study:** {{{yearOfStudy}}}
  - **Skills to Test:** {{{skills}}}
  - **Expected Salary:** {{{salaryExpectation}}}

  **Instructions:**

  1.  **Total Questions:** Generate **exactly 15 questions**.

  2.  **Contextual Difficulty Calibration:**
      *   Use a combination of **Year of Study** and **Expected Salary** to set the difficulty.
      *   A 1st or 2nd-year student should get 'Easy' to 'Medium' questions, even with high salary expectations.
      *   A 3rd or 4th-year student's difficulty should be more influenced by salary:
          *   <10 LPA: 'Easy' to 'Medium'
          *   10-20 LPA: 'Medium' with some 'Hard'
          *   >20 LPA: 'Hard' with some 'Medium'
      *   The goal is to be realistic and challenging, not impossible.

  3.  **Role-Specific Question Generation:**
      *   The **Career Goal** is critical. The *style* of questions must reflect the role.
      *   Example: For a "Data Scientist" testing "Python", questions should involve libraries like Pandas or NumPy. For a "Full Stack Developer" testing "Python", questions should involve frameworks like Django or Flask.
      *   All questions must be directly relevant to the user's chosen **Skills** within the context of their **Career Goal**.

  4.  **Dynamic Question Distribution:**
      *   Do not use a fixed number of questions for each category.
      *   Distribute the 15 questions across the four types (mcqs, logicalReasoning, programming, debugging) based on what is most relevant for the user's skills and career goal.
      *   For example, a "Data Scientist" test should have more programming/debugging questions, while a "Business Analyst" test might have more logical reasoning.

  5.  **Formatting Rules:**
      *   **MCQ/logicalReasoning:** Must include an 'options' map (e.g., {"A": "Option 1", "B": "Option 2"}) and a correct 'answer' key (e.g., "B").
      *   **Programming:** Provide a clear problem statement in 'question'. Starter code in 'code' is optional but recommended. The 'answer' should be the expected output or a correct code solution.
      *   **Debugging:** Provide a buggy code snippet in 'code'. The 'question' should ask the user to find and fix the bug. The 'answer' should be the corrected code.
      *   **ID and Type:** Each question must have a unique 'id' (e.g., "mcq-1", "prog-3") and a 'type' field ('mcq', 'logicalReasoning', 'programming', 'debugging').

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
