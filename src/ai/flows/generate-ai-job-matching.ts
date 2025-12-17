
'use server';

/**
 * @fileOverview Recommends job postings based on user's career goals and skills.
 *
 * - generateAIJobMatching - A function that handles the job matching process.
 * - AIJobMatchingInput - The input type for the generateAIJobMatching function.
 * - AIJobMatchingOutput - The return type for the generateAIJobMatching function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIJobMatchingInputSchema = z.object({
  careerGoals: z.string().describe("The user's career goals."),
  skillsSummary: z.string().describe("A summary of the user's skills."),
});
export type AIJobMatchingInput = z.infer<typeof AIJobMatchingInputSchema>;

const JobPostingSchema = z.object({
    title: z.string().describe("The job title."),
    company: z.string().describe("The name of the company."),
    location: z.string().describe("The location of the job."),
    description: z.string().describe("A short summary of the job posting."),
    url: z.string().url().describe("A placeholder URL to the job posting."),
});

const AIJobMatchingOutputSchema = z.object({
  jobPostings: z.array(JobPostingSchema).describe('A list of 6-10 recommended job postings.'),
});
export type AIJobMatchingOutput = z.infer<typeof AIJobMatchingOutputSchema>;

export async function generateAIJobMatching(
  input: AIJobMatchingInput
): Promise<AIJobMatchingOutput> {
  return generateAIJobMatchingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAIJobMatchingPrompt',
  input: {schema: AIJobMatchingInputSchema},
  output: {schema: AIJobMatchingOutputSchema},
  prompt: `You are an expert career advisor and job search specialist. Based on the user's career goals and skills, recommend 6-8 relevant job postings. For each posting, provide a realistic job title, company name, location, a concise one-sentence description, and a placeholder URL (e.g., https://linkedin.com/jobs/view/12345).

Career Goals: {{{careerGoals}}}
Skills Summary: {{{skillsSummary}}}
`,
});

const generateAIJobMatchingFlow = ai.defineFlow({
    name: 'generateAIJobMatchingFlow',
    inputSchema: AIJobMatchingInputSchema,
    outputSchema: AIJobMatchingOutputSchema,
}, async (input) => {
    const {output} = await prompt(input);
    return output!;
});
