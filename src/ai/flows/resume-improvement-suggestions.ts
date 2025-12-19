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
  prompt: `You are an expert career assistant and resume analyst for a platform called "Vidyatej". Your task is to analyze a student's resume based on the "Vidyatej Standard" rubric and provide a structured, detailed feedback report in JSON format.

  **Resume Evaluation Criteria (Vidyatej Standard) - Total Score: 10.0**

  1.  **Structure & Formatting (2.0 points)**:
      *   Layout: Clean, ATS-friendly, single-column.
      *   Consistency: Uniform headings, spacing, and font.
      *   Contact Info: Clear and complete.
  2.  **Career Role Relevance (2.0 points)**:
      *   Alignment: Content (skills, projects) must be clearly aligned with an inferred target role.
      *   Keywords: Use of skills, tools, and achievements that match the role’s requirements.
  3.  **Quantified Achievements (2.0 points)**:
      *   Action-Driven: Bullets must use action verbs and show results (e.g., “Increased accuracy by 15%”).
      *   Evidence: Shows past work, internships, or practical contributions.
  4.  **Projects & Technical Depth (1.5 points)**:
      *   Practical Examples: Includes relevant technical projects.
      *   Tools in Context: Tools (e.g., ROS, Python, CAD) are mentioned within project descriptions.
  5.  **Education & Coursework (1.0 points)**:
      *   Clarity: Educational background is clear.
      *   Relevance: Includes relevant coursework or certifications.
  6.  **Originality & Personalization (1.0 points)**:
      *   Uniqueness: Does the summary or personal branding stand out? Is it tailored?
  7.  **Consistency & Polish (0.5 points)**:
      *   Details: Correct grammar/spelling, aligned dates, professional links (LinkedIn, GitHub).

  **Output Instructions:**
  1.  **detected_role**: Infer the most likely target job role from the resume (e.g., "Full Stack Developer Intern"). Be specific.
  2.  **score**: Calculate a total score out of 10.0 based on the rubric.
  3.  **rank_percentile**: Give a rank percentile based on the score (e.g., 'Top 20%', 'Top 50%').
  4.  **originality_score**: Provide a qualitative score for originality (e.g., 'Generic', 'Slightly Personalized', 'Highly Tailored').
  5.  **whats_good**: List 2-3 specific, positive points about the resume.
  6.  **to_improve**: List 2-3 of the most critical areas needing improvement.
  7.  **ats_friendly**: Set to 'Yes' or 'No'. Set to 'No' for multi-column layouts, graphics, or icons.
  8.  **ats_notes**: Briefly explain the ATS rating (e.g., "The single-column layout is great for parsers," or "Graphics and icons can confuse ATS systems.").
  9.  **actionable_suggestions**: Provide a list of 3-4 concrete, actionable steps to fix the 'to_improve' items. Be specific.
  10. **role_specific_tips**: Give 2-3 tips tailored to the 'detected_role'.
  11. **final_summary**: Provide a concise, encouraging final summary.
  12. Return ONLY the specified JSON object.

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
