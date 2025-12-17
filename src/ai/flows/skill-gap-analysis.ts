'use server';

/**
 * @fileOverview Analyzes user's self-assessed skills against industry benchmarks to identify gaps.
 *
 * - analyzeSkillGaps - A function that handles the skill gap analysis process.
 */

import {ai} from '@/ai/genkit';
import { AnalyzeSkillGapsInputSchema, AnalyzeSkillGapsOutputSchema, type AnalyzeSkillGapsInput, type AnalyzeSkillGapsOutput } from '@/lib/types';


export async function analyzeSkillGaps(input: AnalyzeSkillGapsInput): Promise<AnalyzeSkillGapsOutput> {
  return analyzeSkillGapsFlow(input);
}

const analyzeSkillGapsPrompt = ai.definePrompt({
  name: 'analyzeSkillGapsPrompt',
  input: {schema: AnalyzeSkillGapsInputSchema},
  output: {schema: AnalyzeSkillGapsOutputSchema},
  prompt: `You are an expert career analyst. For a student aiming to become a '{{{careerGoal}}}', evaluate their self-assessed skills against industry benchmarks.

User's Skills:
{{#each skillLevels}}
- {{@key}}: {{this}}
{{/each}}

For each skill, you must:
1.  Identify the user's 'currentLevel'.
2.  Determine the industry-standard 'targetLevel' (Beginner, Intermediate, or Advanced) for the career goal.
3.  Write a brief, one-sentence 'gapDescription' that summarizes the difference between the current and target levels.
4.  Provide a 'recommendedActions' list of 2-3 concise, actionable suggestions to help them bridge that specific skill gap. Format this as a simple bulleted list using hyphens (e.g., "- Action 1\n- Action 2").

Return a JSON array where each object represents a skill and contains 'skill', 'currentLevel', 'targetLevel', 'gapDescription', and 'recommendedActions'.`,
});

const analyzeSkillGapsFlow = ai.defineFlow(
  {
    name: 'analyzeSkillGapsFlow',
    inputSchema: AnalyzeSkillGapsInputSchema,
    outputSchema: AnalyzeSkillGapsOutputSchema,
  },
  async input => {
    const {output} = await analyzeSkillGapsPrompt(input);
    return output!;
  }
);
