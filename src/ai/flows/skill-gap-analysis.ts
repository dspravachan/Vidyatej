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
    userLevel: SkillLevel.describe("The user's self-assessed skill level."),
    benchmarkLevel: SkillLevel.describe("The skill level typically required by the industry for the specified career goal."),
    gap: z.number().describe("A numerical representation of the gap (-2 to 2, where positive means user is ahead, negative means user is behind, 0 means on-par)."),
    suggestion: z.string().describe("A concise, actionable suggestion for the user to bridge this specific skill gap."),
});

export const AnalyzeSkillGapsOutputSchema = z.record(SkillGapDetailSchema);

export type AnalyzeSkillGapsOutput = z.infer<typeof AnalyzeSkillGapsOutputSchema>;


export async function analyzeSkillGaps(input: AnalyzeSkillGapsInput): Promise<AnalyzeSkillGapsOutput> {
  return analyzeSkillGapsFlow(input);
}

const analyzeSkillGapsPrompt = ai.definePrompt({
  name: 'analyzeSkillGapsPrompt',
  input: {schema: AnalyzeSkillGapsInputSchema},
  output: {schema: AnalyzeSkillGapsOutputSchema},
  prompt: `You are an expert career analyst. For a student aiming to become a '{{{careerGoal}}}', evaluate their self-assessed skills against industry benchmarks.

For each skill provided, you must:
1.  Determine the industry-standard 'benchmarkLevel' (Beginner, Intermediate, or Advanced) required for the career goal.
2.  Compare the user's level to the benchmark level to calculate a 'gap' score from -2 to 2. (e.g., User: Beginner, Benchmark: Advanced -> Gap: -2; User: Advanced, Benchmark: Intermediate -> Gap: 1).
3.  Provide a short, actionable 'suggestion' to help them bridge that specific gap.

User's Skills:
{{#each skillLevels}}
- {{@key}}: {{this}}
{{/each}}

Return a JSON object where keys are the skill names and values are objects containing 'userLevel', 'benchmarkLevel', 'gap', and 'suggestion'.`,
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
