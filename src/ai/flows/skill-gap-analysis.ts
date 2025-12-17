'use server';

/**
 * @fileOverview Analyzes user's self-assessed skills against industry benchmarks to identify gaps.
 *
 * - analyzeSkillGaps - A function that handles the skill gap analysis process.
 * - AnalyzeSkillGapsInput - The input type for the analyzeSkillGaps function.
 * - AnalyzeSkillGapsOutput - The return type for the analyzeSkillGaps function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SkillLevel = z.enum(["Beginner", "Intermediate", "Advanced"]);
const SkillLevelMap = z.record(SkillLevel);

export const AnalyzeSkillGapsInputSchema = z.object({
  careerGoal: z.string().describe("The user's desired career goal."),
  skillLevels: SkillLevelMap.describe("A map of user's skills to their self-assessed proficiency levels."),
});
export type AnalyzeSkillGapsInput = z.infer<typeof AnalyzeSkillGapsInputSchema>;


const SkillGapDetailSchema = z.object({
    skill: z.string().describe("The name of the skill being analyzed."),
    currentLevel: SkillLevel.describe("The user's self-assessed skill level."),
    targetLevel: SkillLevel.describe("The skill level typically required by the industry for the specified career goal."),
    gapDescription: z.string().describe("A human-readable description of the skill gap (e.g., 'You are on track!', 'There is a significant gap to bridge.')."),
    recommendedActions: z.string().describe("A list of 2-3 specific, actionable recommendations for the user to bridge this gap, formatted as a simple bulleted list (e.g., '- Take an advanced course on data structures.\n- Build a project that uses API integration.')."),
});

export const AnalyzeSkillGapsOutputSchema = z.array(SkillGapDetailSchema);
export type AnalyzeSkillGapsOutput = z.infer<typeof AnalyzeSkillGapsOutputSchema>;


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
