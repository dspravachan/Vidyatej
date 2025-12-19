'use server';

/**
 * @fileOverview Generates a practical skill test with a mix of question types based on user's career goal and selected skills.
 * This file was refactored to use a multi-prompt, orchestrated approach for better reliability and question quality.
 */

import {ai} from '@/ai/genkit';
import {
  GenerateSkillTestInputSchema,
  GenerateSkillTestOutputSchema,
  type GenerateSkillTestInput,
  type GenerateSkillTestOutput,
  McqQuestionSchema,
  LogicalReasoningQuestionSchema,
  ProgrammingQuestionSchema,
  DebuggingQuestionSchema,
  BaseTestGenerationInputSchema,
} from '@/lib/types';
import {z} from 'zod';

export async function generateSkillTest(
  input: GenerateSkillTestInput
): Promise<GenerateSkillTestOutput> {
  return generateSkillTestFlow(input);
}

// Define specialized input schemas for each question type prompt
const McqGenerationInputSchema = BaseTestGenerationInputSchema.extend({
  count: z.number().describe('Number of MCQ questions to generate.'),
});
const LogicalReasoningGenerationInputSchema = BaseTestGenerationInputSchema.extend({
    count: z.number().describe('Number of Logical Reasoning questions to generate.'),
});
const ProgrammingGenerationInputSchema = BaseTestGenerationInputSchema.extend({
  count: z.number().describe('Number of Programming questions to generate.'),
});
const DebuggingGenerationInputSchema = BaseTestGenerationInputSchema.extend({
  count: z.number().describe('Number of Debugging questions to generate.'),
});


// #################################################################
// Specialized Prompts for each question type
// #################################################################

const mcqPrompt = ai.definePrompt({
  name: 'generateMcqPrompt',
  input: {schema: McqGenerationInputSchema},
  output: {schema: z.array(McqQuestionSchema)},
  prompt: `
    You are an expert in creating multiple-choice questions for technical assessments.
    Generate {{{count}}} questions based on the user's profile.

    **User Profile:**
    - Career Goal: {{{careerGoal}}}
    - Year of Study: {{{yearOfStudy}}}
    - Skills to Test: {{{skills}}}
    - Salary Expectation: {{{salaryExpectation}}}

    **Instructions:**
    - Calibrate difficulty based on Year of Study and Salary.
    - Questions must be relevant to the user's Skills in the context of their Career Goal.
    - Each question must have 4 options (A, B, C, D) and one correct answer.
    - Provide a unique ID for each question (e.g., "mcq-1").
    - Return ONLY a JSON array of question objects.
  `,
});

const logicalReasoningPrompt = ai.definePrompt({
  name: 'generateLogicalReasoningPrompt',
  input: {schema: LogicalReasoningGenerationInputSchema},
  output: {schema: z.array(LogicalReasoningQuestionSchema)},
  prompt: `
    You are an expert in creating logical reasoning puzzles for technical assessments.
    Generate {{{count}}} questions based on the user's profile.

    **User Profile:**
    - Career Goal: {{{careerGoal}}}
    - Year of Study: {{{yearOfStudy}}}
    - Skills to Test: {{{skills}}}
    - Salary Expectation: {{{salaryExpectation}}}

    **Instructions:**
    - Calibrate difficulty based on Year of Study and Salary.
    - Questions should test analytical and problem-solving abilities.
    - Each question must have 4 options (A, B, C, D) and one correct answer.
    - Provide a unique ID for each question (e.g., "logical-1").
    - Return ONLY a JSON array of question objects.
  `,
});

const programmingPrompt = ai.definePrompt({
  name: 'generateProgrammingPrompt',
  input: {schema: ProgrammingGenerationInputSchema},
  output: {schema: z.array(ProgrammingQuestionSchema)},
  prompt: `
    You are an expert in creating programming challenges for technical assessments.
    Generate {{{count}}} questions based on the user's profile.

    **User Profile:**
    - Career Goal: {{{careerGoal}}}
    - Year of Study: {{{yearOfStudy}}}
    - Skills to Test: {{{skills}}}
    - Salary Expectation: {{{salaryExpectation}}}

    **Instructions:**
    - Calibrate difficulty based on Year of Study and Salary.
    - The style of the question must reflect the role (e.g., Data Science roles get Pandas/Numpy questions, Web Devs get DOM/API questions).
    - Provide a clear problem statement, optional starter code, and a correct answer (either expected output or a valid code solution).
    - Provide a unique ID for each question (e.g., "prog-1").
    - Return ONLY a JSON array of question objects.
  `,
});

const debuggingPrompt = ai.definePrompt({
  name: 'generateDebuggingPrompt',
  input: {schema: DebuggingGenerationInputSchema},
  output: {schema: z.array(DebuggingQuestionSchema)},
  prompt: `
    You are an expert in creating debugging challenges for technical assessments.
    Generate {{{count}}} questions based on the user's profile.

    **User Profile:**
    - Career Goal: {{{careerGoal}}}
    - Year of Study: {{{yearOfStudy}}}
    - Skills to Test: {{{skills}}}
    - Salary Expectation: {{{salaryExpectation}}}

    **Instructions:**
    - Calibrate difficulty based on Year of Study and Salary.
    - Provide a buggy code snippet and a question asking the user to find and fix the bug.
    - The bug should be relevant to the user's skills and career goal.
    - The answer should be the corrected code snippet.
    - Provide a unique ID for each question (e.g., "debug-1").
    - Return ONLY a JSON array of question objects.
  `,
});


// #################################################################
// Main Orchestrator Flow
// #################################################################

const generateSkillTestFlow = ai.defineFlow(
  {
    name: 'generateSkillTestFlow',
    inputSchema: GenerateSkillTestInputSchema,
    outputSchema: GenerateSkillTestOutputSchema,
  },
  async (input) => {
    // Define the number of questions for each category
    const counts = {
      mcqs: 3,
      logicalReasoning: 3,
      programming: 5,
      debugging: 4,
    };

    // Prepare the input for each specialized prompt
    const basePayload = {
      careerGoal: input.careerGoal,
      yearOfStudy: input.yearOfStudy,
      skills: input.skills.join(', '),
      salaryExpectation: input.salaryExpectation,
    };

    // Call all the specialized prompts in parallel
    const [mcqResult, logicalResult, programmingResult, debuggingResult] =
      await Promise.all([
        mcqPrompt({...basePayload, count: counts.mcqs}),
        logicalReasoningPrompt({...basePayload, count: counts.logicalReasoning}),
        programmingPrompt({...basePayload, count: counts.programming}),
        debuggingPrompt({...basePayload, count: counts.debugging}),
      ]);

    // Assemble the final output object
    const finalOutput: GenerateSkillTestOutput = {
      mcqs: mcqResult.output || [],
      logicalReasoning: logicalResult.output || [],
      programming: programmingResult.output || [],
      debugging: debuggingResult.output || [],
    };
    
    // Validate that we have the correct total number of questions
    const totalGenerated = finalOutput.mcqs.length + finalOutput.logicalReasoning.length + finalOutput.programming.length + finalOutput.debugging.length;
    if (totalGenerated < 15) {
        throw new Error(`AI only generated ${totalGenerated}/15 questions. Please try again.`);
    }

    return finalOutput;
  }
);
