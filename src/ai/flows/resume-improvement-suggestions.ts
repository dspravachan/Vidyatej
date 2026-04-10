'use server';

/**
 * @fileOverview This file defines the resume analysis flow. It takes extracted resume text
 * as input and provides feedback and suggestions for improvement.
 */

import {ai} from '@/ai/genkit';
import { ResumeImprovementSuggestionsInputSchema, ResumeImprovementSuggestionsOutputSchema, type ResumeImprovementSuggestionsInput, type ResumeImprovementSuggestionsOutput } from '@/lib/types';


export async function resumeImprovementSuggestions(
  input: ResumeImprovementSuggestionsInput
): Promise<ResumeImprovementSuggestionsOutput> {
  return resumeImprovementSuggestionsFlow(input);
}

const resumeAnalysisPrompt = ai.definePrompt({
  name: 'resumeAnalysisPrompt',
  input: {schema: ResumeImprovementSuggestionsInputSchema},
  output: {schema: ResumeImprovementSuggestionsOutputSchema},
  config: {
    safetySettings: [
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_ONLY_HIGH' },
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_ONLY_HIGH' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_ONLY_HIGH' },
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_ONLY_HIGH' },
    ],
  },
  prompt: `You are an expert career assistant and resume analyst for a platform called "Vidyatej". Your task is to analyze the following extracted resume text and provide a structured, detailed feedback report.

  **Extracted Resume Text:**
  {{{resumeText}}}

  **Analysis & Output Instructions:**
  1.  **Infer the Target Role**: Analyze the text to infer the most likely target job role (e.g., "Full Stack Developer Intern").
  2.  **Generate Feedback as Markdown**: Based on the "Vidyatej Standard" rubric below, generate a comprehensive analysis. Format the entire output as a single markdown string.
  3.  **Return JSON**: Your final output must be a JSON object with two keys:
      - \`detectedRole\`: The role you inferred in step 1.
      - \`analysisMarkdown\`: The full markdown-formatted analysis from step 2.

  **Vidyatej Standard Rubric (for your analysis):**
  - **Structure & Formatting (2.0 points)**: Is it clean, ATS-friendly, and consistent?
  - **Career Role Relevance (2.0 points)**: Are skills and projects aligned with the target role?
  - **Quantified Achievements (2.0 points)**: Does it use action verbs and show results?
  - **Projects & Technical Depth (1.5 points)**: Does it include relevant technical projects?
  - **Education & Coursework (1.0 points)**: Is the education section clear and relevant?
  - **Originality & Personalization (1.0 points)**: Is the summary tailored and unique?
  - **Consistency & Polish (0.5 points)**: Is it free of typos and grammatical errors?

  **Markdown Output Structure (Use this exact format):**

  ## Resume Feedback Report

  ### Overall Score: **[Score]/10.0**
  *Rank: [e.g., Top 20%]* | *Originality: [e.g., Highly Tailored]*

  ---

  ### ✅ What's Good
  * [List 2-3 specific, positive points]
  * ...

  ### 📈 Areas to Improve
  * [List 2-3 of the most critical areas needing improvement]
  * ...

  ### 💡 Actionable Suggestions
  * [Provide 3-4 concrete, actionable steps to fix the improvement areas]
  * ...

  ### 🎯 Role-Specific Tips for a [Detected Role]
  * [Give 2-3 tips tailored to the detected role]
  * ...

  ### 🤖 ATS Compatibility: **[Yes/No]**
  *Note: [Briefly explain the ATS rating, e.g., "The single-column layout is great for parsers."]*

  ---

  ### Final Summary
  *"[Provide a concise, encouraging final summary]"*
`,
});

const resumeImprovementSuggestionsFlow = ai.defineFlow(
  {
    name: 'resumeImprovementSuggestionsFlow',
    inputSchema: ResumeImprovementSuggestionsInputSchema,
    outputSchema: ResumeImprovementSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await resumeAnalysisPrompt(input);
    if (!output) {
      throw new Error('AI failed to generate resume analysis.');
    }
    return output;
  }
);
