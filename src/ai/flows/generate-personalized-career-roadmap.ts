'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating a personalized career roadmap.
 *
 * The flow takes user's current skills, desired career goals, and identified skill gaps as input,
 * and generates a comprehensive career plan with actionable milestones.
 *
 * @module src/ai/flows/generate-personalized-career-roadmap
 *
 * @interface GeneratePersonalizedCareerRoadmapInput - Defines the input schema for the flow.
 * @interface GeneratePersonalizedCareerRoadmapOutput - Defines the output schema for the flow.
 * @function generatePersonalizedCareerRoadmap - The main function to trigger the career roadmap generation.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedCareerRoadmapInputSchema = z.object({
  currentSkills: z
    .string()
    .describe('A comma-separated list of the user\'s current skills.'),
  careerGoals: z.string().describe('The user\'s desired career goals.'),
  skillGaps: z
    .string()
    .describe(
      'A comma-separated list of the skill gaps identified for the user.'
    ),
});
export type GeneratePersonalizedCareerRoadmapInput = z.infer<
  typeof GeneratePersonalizedCareerRoadmapInputSchema
>;

const GeneratePersonalizedCareerRoadmapOutputSchema = z.object({
  roadmap: z.string().describe('A detailed career roadmap for the user.'),
});
export type GeneratePersonalizedCareerRoadmapOutput = z.infer<
  typeof GeneratePersonalizedCareerRoadmapOutputSchema
>;

export async function generatePersonalizedCareerRoadmap(
  input: GeneratePersonalizedCareerRoadmapInput
): Promise<GeneratePersonalizedCareerRoadmapOutput> {
  return generatePersonalizedCareerRoadmapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedCareerRoadmapPrompt',
  input: {schema: GeneratePersonalizedCareerRoadmapInputSchema},
  output: {schema: GeneratePersonalizedCareerRoadmapOutputSchema},
  prompt: `You are an expert career coach. Generate a personalized career roadmap for the user based on their current skills, career goals, and identified skill gaps.

Current Skills: {{{currentSkills}}}
Career Goals: {{{careerGoals}}}
Skill Gaps: {{{skillGaps}}}

Provide a detailed roadmap with actionable steps and milestones to help the user achieve their career goals. The roadmap should be well-structured and easy to follow.`,
});

const generatePersonalizedCareerRoadmapFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedCareerRoadmapFlow',
    inputSchema: GeneratePersonalizedCareerRoadmapInputSchema,
    outputSchema: GeneratePersonalizedCareerRoadmapOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
