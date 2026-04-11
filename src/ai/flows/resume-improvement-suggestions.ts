'use server';

/**
 * @fileOverview This file defines the high-precision resume analysis flow. 
 * It uses a multi-layered rubric to provide industry-leading, unbiased feedback.
 */

import {aiGemini as ai} from '@/ai/genkit';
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
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
    ],
  },
  prompt: `You are a Principal Technical Recruiter and Career Strategist at Vidyatej. Your mission is to provide a world-class, hyper-accurate resume audit that surpasses standard tools by focusing on strategic impact, technical precision, and unbiased meritocracy.

  **Extracted Resume Content:**
  {{{resumeText}}}

  **Vidyatej Analysis Protocol (Hyper-Critical):**
  1. **Strategic Impact Analysis**: Look for the STAR method (Situation, Task, Action, Result). If achievements are not quantified with percentages, currency, or time-saving metrics, identify this as a major gap.
  2. **Technical Stack Depth**: Distinguish between a "laundry list" of skills and actual applied expertise. Check if projects demonstrate the use of the listed skills.
  3. **ATS & Semantic Mapping**: Evaluate how effectively the resume communicates its value to modern algorithmic parsers used by top-tier tech companies.
  4. **Unbiased Assessment**: Focus strictly on professional competency and evidence of impact. Ignore institutional pedigree bias.

  **Vidyatej Proprietary Rubric (10.0 Scale):**
  - **Strategic Impact & Metrics (2.5 pts)**: Are there specific, quantifiable results? (e.g., "Increased X by Y%")
  - **Technical Stack Alignment (2.0 pts)**: Is the expertise relevant to the detected role and applied in projects?
  - **Information Architecture (1.5 pts)**: Is the hierarchy clear for a 6-second recruiter scan?
  - **Semantic Optimization (1.5 pts)**: Does the terminology match industry-standard "North Star" roles?
  - **Narrative Consistency (1.5 pts)**: Does every bullet point build towards the target career goal?
  - **Precision & Polish (1.0 pts)**: Zero tolerance for grammatical drift or inconsistent formatting.

  **Instructions:**
  - Infer the **Detected Role** with high precision.
  - Return a JSON object with `detectedRole` and `analysisMarkdown`.
  - The `analysisMarkdown` must follow the structure below exactly.

  **Markdown Output Structure:**

  ## Vidyatej Resume Intelligence Report

  ### Overall Score: **[Score]/10.0**
  *Percentile Match: [e.g., 85th Percentile for this role]*

  ---

  ### 📊 Competency Profile: [Detected Role]
  | Category | Rating |
  | :--- | :--- |
  | Strategic Impact | [Score]/2.5 |
  | Tech Alignment | [Score]/2.0 |
  | ATS Optimization | [Score]/1.5 |

  ---

  ### ⚡ Strategic Strengths
  * [Identify 2-3 high-impact areas where the candidate excels]
  * ...

  ### ⚠️ Critical Gaps
  * [Identify 2-3 areas that would cause a recruiter to reject the application]
  * ...

  ### 🛠️ Actionable Roadmap for Improvement
  1. **[Priority 1]**: [Specific, technical instruction on what to rewrite or add]
  2. **[Priority 2]**: [Instruction on quantifying specific achievements]
  3. **[Priority 3]**: [Advice on structural or formatting changes]

  ### 🤖 ATS & Recruiter Readiness: **[Yes/No/Partial]**
  *Audit Note: [Technical explanation of how a parser or human would view this resume in the first 6 seconds.]*

  ---

  ### Principal Recruiter Summary
  *"[Provide a sharp, professional, and unbiased final verdict on the candidate's current market readiness.]"*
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
      throw new Error('Vidyatej Intelligence Engine failed to generate an accurate analysis.');
    }
    return output;
  }
);
