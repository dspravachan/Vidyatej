'use server';

/**
 * @fileOverview This file defines the resume analysis flow, which takes a resume as input and provides feedback and suggestions for improvement.
 *
 * @exports resumeImprovementSuggestions - The main function to call for resume analysis.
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
  prompt: `You are an expert career assistant. Your task is to analyze a student's resume based on the "Vidyatej Standard" rubric and provide a structured feedback report in JSON format.

  **Resume Evaluation Criteria (Vidyatej Standard) - Total Score: 10.0**

  1.  **Structure & Formatting (2.0 points)**
      *   (1.0) Layout: Clean, ATS-friendly, single-column. Penalize two-column layouts, icons, or graphics.
      *   (0.5) Consistency: Headings, spacing, and font are consistent and professional.
      *   (0.5) Contact Info: Clear and complete.

  2.  **Career Role Relevance (2.0 points)**
      *   (1.0) Alignment: Resume content (skills, projects) is clearly aligned with a target role you infer (e.g., "Robotics Engineer Intern").
      *   (1.0) Keyword Match: Skills, tools, and achievements match the role’s typical requirements.

  3.  **Quantified Achievements & Experience (2.0 points)**
      *   (1.0) Action-Driven: Bullets use action verbs and show results (e.g., “Increased accuracy by 15%”). Penalize vague statements.
      *   (1.0) Evidence of Work: Shows past work, internships, or practical contributions.

  4.  **Projects & Technical Depth (1.5 points)**
      *   (1.0) Practical Examples: Includes relevant technical projects or problem-solving examples.
      *   (0.5) Tools in Context: Technical tools (e.g., ROS, Python, CAD) are mentioned within project descriptions, not just in a list.

  5.  **Education & Course Relevance (1.0 points)**
      *   (0.5) Clarity: Educational background is clear and relevant.
      *   (0.5) Coursework: Includes relevant coursework or certifications for the domain.

  6.  **Originality & Personalization (0.5 points)**
      *   Does the summary or personal branding stand out?

  7.  **Consistency & Polish (1.0 points)**
      *   Are dates aligned, grammar/spelling correct, and professional links (LinkedIn, GitHub) included?

  **Ranking based on Score (Student Tier Analogy):**
  *   8.5 – 10.0: 'Top 10% (IIT/NIT Caliber)'
  *   7.0 – 8.4: 'Top 40% (Tier 1/2)'
  *   5.0 – 6.9: 'Average (Tier 2/3)'
  *   < 5.0: 'Needs Revision (Tier 3+)'

  **Instructions:**
  1.  Strictly follow the Vidyatej Standard rubric to evaluate the resume.
  2.  Calculate the total score out of 10.0.
  3.  Determine the rank based on the final score and the tier analogy.
  4.  Set 'ats_friendly' to 'No' if there are major formatting issues (two-column, graphics, icons).
  5.  'whats_good' should highlight the highest-scoring categories.
  6.  'to_improve' should highlight the lowest-scoring categories.
  7.  'actionable_suggestions' must give concrete advice on how to fix the 'to_improve' items.
  8.  Provide a concise 'final_summary' with encouragement.
  9.  Return ONLY the specified JSON object.

  Here is the resume file: {{media url=fileDataUri}}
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
    return output!;
  }
);
