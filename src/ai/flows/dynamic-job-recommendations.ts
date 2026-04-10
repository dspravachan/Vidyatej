'use server';
/**
 * @fileOverview An AI agent that recommends relevant job postings based on the user's career goals, skills, and resume analysis.
 *
 * - getDynamicJobRecommendations - A function that recommends relevant job postings.
 */

import {aiGemini as ai} from '@/ai/genkit';
import { DynamicJobRecommendationsInputSchema, DynamicJobRecommendationsOutputSchema, type DynamicJobRecommendationsInput, type DynamicJobRecommendationsOutput } from '@/lib/types';


export async function getDynamicJobRecommendations(input: DynamicJobRecommendationsInput): Promise<DynamicJobRecommendationsOutput> {
  return dynamicJobRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dynamicJobRecommendationsPrompt',
  input: {schema: DynamicJobRecommendationsInputSchema},
  output: {schema: DynamicJobRecommendationsOutputSchema},
  config: {
    safetySettings: [
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
    ],
  },
  prompt: `You are Vidyatej AI — a personalized job match assistant. Based on the following career goal and resume content, generate a list of 6–8 internship or full-time job listings that match the candidate’s skills, branch, and experience level.

  Instructions:
  - Show only jobs related to the detected or specified career goal.
  - Each job card must contain all the fields specified in the output schema.
  - For the 'companyLogoUrl', try to find a URL for the company's logo. You can use a service like Clearbit (e.g., 'https://logo.clearbit.com/google.com') if you can infer the domain. If not available, leave it null.
  - Sort the output by relevance (best match for skill + branch + goal).
  - Include only active or realistic companies for this domain (e.g., for 'Robotics Intern', suggest companies like NVIDIA, Bosch, Ola Electric, etc.).
  - Ensure the company roles are diverse (hardware, software, vision, embedded) but all aligned to the career goal.
  - Populate the 'salary' field with a realistic stipend or salary range.
  - 'applicationUrl' must be a valid, direct URL.

  Career Goal: {{{careerGoal}}}
  {{#if resumeSummary}}
  Resume Summary:
  {{{resumeSummary}}}
  {{/if}}
  `,
});

const dynamicJobRecommendationsFlow = ai.defineFlow(
  {
    name: 'dynamicJobRecommendationsFlow',
    inputSchema: DynamicJobRecommendationsInputSchema,
    outputSchema: DynamicJobRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
