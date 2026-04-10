'use server';

/**
 * @fileOverview This file defines a Genkit flow for extracting plain text from a resume file.
 * This is the first step in the two-step resume analysis process.
 */

import {aiGemini as ai} from '@/ai/genkit';
import { ExtractTextFromResumeInputSchema, ExtractTextFromResumeOutputSchema, type ExtractTextFromResumeInput, type ExtractTextFromResumeOutput } from '@/lib/types';

export async function extractTextFromResume(
  input: ExtractTextFromResumeInput
): Promise<ExtractTextFromResumeOutput> {
  return extractTextFromResumeFlow(input);
}

const extractTextPrompt = ai.definePrompt({
  name: 'extractTextFromResumePrompt',
  input: {schema: ExtractTextFromResumeInputSchema},
  output: {schema: ExtractTextFromResumeOutputSchema},
  prompt: `You are an Optical Character Recognition (OCR) AI. Your one and only task is to extract all the text from the provided document image.

  **Document to process:** {{media url=fileDataUri}}

  **Instructions:**
  1.  Read all visible text from the document.
  2.  Return the extracted text as a single, unformatted string in the \`resumeText\` field.
  3.  Do NOT analyze, summarize, or alter the text in any way.
  4.  Do NOT include any commentary, greetings, or additional information.
  5.  Your output MUST be ONLY the specified JSON object.`,
});

const extractTextFromResumeFlow = ai.defineFlow(
  {
    name: 'extractTextFromResumeFlow',
    inputSchema: ExtractTextFromResumeInputSchema,
    outputSchema: ExtractTextFromResumeOutputSchema,
  },
  async input => {
    const {output} = await extractTextPrompt(input);
    if (!output) {
      throw new Error('AI failed to extract text from the resume file.');
    }
    return output;
  }
);
