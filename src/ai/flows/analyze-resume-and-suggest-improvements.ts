'use server';
/**
 * @fileOverview Analyzes a user's resume and provides AI-powered feedback with actionable suggestions.
 *
 * - analyzeResumeAndSuggestImprovements - A function that handles the resume analysis and improvement process.
 * - AnalyzeResumeAndSuggestImprovementsInput - The input type for the analyzeResumeAndSuggestImprovements function.
 * - AnalyzeResumeAndSuggestImprovementsOutput - The return type for the analyzeResumeAndSuggestImprovements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeResumeAndSuggestImprovementsInputSchema = z.object({
  resumeDataUri: z
    .string()
    .describe(
      "A resume file, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeResumeAndSuggestImprovementsInput = z.infer<
  typeof AnalyzeResumeAndSuggestImprovementsInputSchema
>;

const AnalyzeResumeAndSuggestImprovementsOutputSchema = z.object({
  feedbackReport: z.string().describe('A detailed feedback report with actionable suggestions for resume improvement.'),
});
export type AnalyzeResumeAndSuggestImprovementsOutput = z.infer<
  typeof AnalyzeResumeAndSuggestImprovementsOutputSchema
>;

export async function analyzeResumeAndSuggestImprovements(
  input: AnalyzeResumeAndSuggestImprovementsInput
): Promise<AnalyzeResumeAndSuggestImprovementsOutput> {
  return analyzeResumeAndSuggestImprovementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeResumeAndSuggestImprovementsPrompt',
  input: {schema: AnalyzeResumeAndSuggestImprovementsInputSchema},
  output: {schema: AnalyzeResumeAndSuggestImprovementsOutputSchema},
  prompt: `You are a resume expert. Analyze the resume and provide actionable feedback to improve it.

Resume: {{media url=resumeDataUri}}
`,
});

const analyzeResumeAndSuggestImprovementsFlow = ai.defineFlow(
  {
    name: 'analyzeResumeAndSuggestImprovementsFlow',
    inputSchema: AnalyzeResumeAndSuggestImprovementsInputSchema,
    outputSchema: AnalyzeResumeAndSuggestImprovementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
