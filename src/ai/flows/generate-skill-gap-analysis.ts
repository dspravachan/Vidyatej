'use server';

/**
 * @fileOverview Analyzes user's self-assessed skills against industry benchmarks to identify gaps and provides AI-generated recommendations to bridge them.
 *
 * - generateSkillGapAnalysis - A function that handles the skill gap analysis process.
 * - SkillGapAnalysisInput - The input type for the generateSkillGapAnalysis function.
 * - SkillGapAnalysisOutput - The return type for the generateSkillGapAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SkillGapAnalysisInputSchema = z.object({
  userSkills: z
    .string()
    .describe("A comma-separated list of the user's self-assessed skills and proficiency levels (e.g., 'Python - Advanced, Data Analysis - Intermediate')."),
  industryBenchmarks: z
    .string()
    .describe('A description of the industry benchmark for skills (e.g., average years of experience, key skills required).'),
  careerGoals: z.string().describe("The user's career goals (e.g., 'Become a Data Scientist in the healthcare industry')."),
});
export type SkillGapAnalysisInput = z.infer<typeof SkillGapAnalysisInputSchema>;

const SkillGapAnalysisOutputSchema = z.object({
  strengths: z.string().describe('A summary of the user’s strengths based on their skills.'),
  weaknesses: z.string().describe('A summary of the user’s weaknesses and skill gaps compared to industry benchmarks.'),
  recommendations: z
    .string()
    .describe('Specific, actionable recommendations for the user to bridge their skill gaps, including learning resources and projects.'),
});
export type SkillGapAnalysisOutput = z.infer<typeof SkillGapAnalysisOutputSchema>;

export async function generateSkillGapAnalysis(input: SkillGapAnalysisInput): Promise<SkillGapAnalysisOutput> {
  return skillGapAnalysisFlow(input);
}

const skillGapAnalysisPrompt = ai.definePrompt({
  name: 'skillGapAnalysisPrompt',
  input: {schema: SkillGapAnalysisInputSchema},
  output: {schema: SkillGapAnalysisOutputSchema},
  prompt: `You are a career counselor who specializes in skill gap analysis.

  Based on the user's self-assessed skills, industry benchmarks, and career goals, you will identify the user's strengths, weaknesses, and skill gaps.

  Provide specific, actionable recommendations for the user to bridge their skill gaps.

  User Skills: {{{userSkills}}}
  Industry Benchmarks: {{{industryBenchmarks}}}
  Career Goals: {{{careerGoals}}}

  Strengths: 
  Weaknesses:
  Recommendations:`,
});

const skillGapAnalysisFlow = ai.defineFlow(
  {
    name: 'skillGapAnalysisFlow',
    inputSchema: SkillGapAnalysisInputSchema,
    outputSchema: SkillGapAnalysisOutputSchema,
  },
  async input => {
    const {output} = await skillGapAnalysisPrompt(input);
    return output!;
  }
);
