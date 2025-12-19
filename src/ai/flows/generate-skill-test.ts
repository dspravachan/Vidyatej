
'use server';

/**
 * @fileOverview Generates a practical skill test with a mix of question types based on user's career goal and selected skills.
 *
 * This file uses an orchestrator pattern. A main flow calls four specialized sub-prompts in parallel,
 * each responsible for generating a specific type of question.
 *
 * - generateSkillTest - A function that generates a skill test.
 */

import {ai} from '@/ai/genkit';
import {
  GenerateSkillTestInputSchema,
  GenerateSkillTestOutputSchema,
  McqQuestionSchema,
  LogicalReasoningQuestionSchema,
  ProgrammingQuestionSchema,
  DebuggingQuestionSchema,
  type GenerateSkillTestInput,
  type GenerateSkillTestOutput,
} from '@/lib/types';
import {z} from 'zod';

export async function generateSkillTest(
  input: GenerateSkillTestInput
): Promise<GenerateSkillTestOutput> {
  return generateSkillTestFlow(input);
}

// Input schema for the specialized prompts
const SubPromptInputSchema = z.object({
  count: z.number(),
  skills: z.array(z.string()),
  careerGoal: z.string(),
  yearOfStudy: z.string(),
  salaryExpectation: z.string(),
});

// 1. MCQ Generation Prompt
const mcqPrompt = ai.definePrompt({
  name: 'generateMcqQuestions',
  input: {schema: SubPromptInputSchema},
  output: {schema: z.array(McqQuestionSchema)},
  prompt: `Generate {{{count}}} multiple-choice questions (MCQs) for the following profile.
  - Skills: {{#each skills}} - {{{this}}} {{/each}}
  - Career Goal: {{{careerGoal}}}
  - Year of Study: {{{yearOfStudy}}}
  - Salary Expectation: {{{salaryExpectation}}}
  Each question must have a unique id, the question text, 4 options (A, B, C, D), and the correct answer key.
  Calibrate difficulty based on the user's profile. Return ONLY a JSON array.`,
});

// 2. Logical Reasoning Generation Prompt
const logicalReasoningPrompt = ai.definePrompt({
  name: 'generateLogicalReasoningQuestions',
  input: {schema: SubPromptInputSchema},
  output: {schema: z.array(LogicalReasoningQuestionSchema)},
  prompt: `Generate {{{count}}} logical reasoning questions for the following profile.
  - Skills: {{#each skills}} - {{{this}}} {{/each}}
  - Career Goal: {{{careerGoal}}}
  - Year of Study: {{{yearOfStudy}}}
  - Salary Expectation: {{{salaryExpectation}}}
  Each question must have a unique id, the question text, 4 options (A, B, C, D), and the correct answer key.
  Calibrate difficulty based on the user's profile. Return ONLY a JSON array.`,
});

// 3. Programming Generation Prompt
const programmingPrompt = ai.definePrompt({
  name: 'generateProgrammingQuestions',
  input: {schema: SubPromptInputSchema},
  output: {schema: z.array(ProgrammingQuestionSchema)},
  prompt: `Generate {{{count}}} programming challenges for the following profile.
  - Skills: {{#each skills}} - {{{this}}} {{/each}}
  - Career Goal: {{{careerGoal}}}
  - Year of Study: {{{yearOfStudy}}}
  - Salary Expectation: {{{salaryExpectation}}}
  Each question must have a unique id, a clear problem statement in 'question', an optional 'code' snippet, the 'language', and the 'answer' (expected output or reference solution).
  Calibrate difficulty and choose the language based on the user's profile. Return ONLY a JSON array.`,
});

// 4. Debugging Generation Prompt
const debuggingPrompt = ai.definePrompt({
  name: 'generateDebuggingQuestions',
  input: {schema: SubPromptInputSchema},
  output: {schema: z.array(DebuggingQuestionSchema)},
  prompt: `Generate {{{count}}} debugging problems for the following profile.
  - Skills: {{#each skills}} - {{{this}}} {{/each}}
  - Career Goal: {{{careerGoal}}}
  - Year of Study: {{{yearOfStudy}}}
  - Salary Expectation: {{{salaryExpectation}}}
  Each question must have a unique id, a question asking to find and fix the bug, the buggy 'code', the 'language', and the 'answer' (the corrected code).
  Calibrate difficulty and choose the language based on the user's profile. Return ONLY a JSON array.`,
});

// Orchestrator Flow
const generateSkillTestFlow = ai.defineFlow(
  {
    name: 'generateSkillTestFlow',
    inputSchema: GenerateSkillTestInputSchema,
    outputSchema: GenerateSkillTestOutputSchema,
  },
  async input => {
    const commonInput = {
      skills: input.skills,
      careerGoal: input.careerGoal,
      yearOfStudy: input.yearOfStudy,
      salaryExpectation: input.salaryExpectation,
    };

    // Run all specialized prompts in parallel
    const [
      {output: mcqs},
      {output: logicalReasoning},
      {output: programming},
      {output: debugging},
    ] = await Promise.all([
      mcqPrompt({...commonInput, count: 3}),
      logicalReasoningPrompt({...commonInput, count: 3}),
      programmingPrompt({...commonInput, count: 5}),
      debuggingPrompt({...commonInput, count: 4}),
    ]);

    if (!mcqs || !logicalReasoning || !programming || !debugging) {
      throw new Error('One or more AI sub-flows failed to generate questions.');
    }

    return {
      mcqs,
      logicalReasoning,
      programming,
      debugging,
    };
  }
);
