'use server';

/**
 * @fileOverview This file defines the skill gap analysis flow.
 *
 * - analyzeSkillGaps - A function that handles the skill gap analysis.
 */

import { ai } from '@/ai/genkit';
import { AnalyzeSkillGapsInputSchema, AnalyzeSkillGapsOutputSchema, type AnalyzeSkillGapsInput, type AnalyzeSkillGapsOutput } from '@/lib/types';


export async function analyzeSkillGaps(
  input: AnalyzeSkillGapsInput
): Promise<AnalyzeSkillGapsOutput> {
  return analyzeSkillGapsFlow(input);
}

const analyzeSkillGapsPrompt = ai.definePrompt({
  name: 'skillGapAnalysisPrompt',
  input: { schema: AnalyzeSkillGapsInputSchema },
  output: { schema: AnalyzeSkillGapsOutputSchema },
  config: {
    safetySettings: [
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_ONLY_HIGH' },
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_ONLY_HIGH' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_ONLY_HIGH' },
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_ONLY_HIGH' },
    ],
  },
  prompt: `You are an expert career coach AI. Your task is to perform a detailed skill gap analysis for a user based on their career goal and self-assessed skill levels.

Analyze each skill provided by the user against the requirements for their stated career goal. For each skill, determine the target proficiency level required for an entry-to-intermediate level position.

For each skill, you must provide:
1.  **skill**: The name of the skill.
2.  **currentLevel**: The user's provided level ('Beginner', 'Intermediate', 'Advanced').
3.  **targetLevel**: The proficiency level industry expects for the user's career goal.
4.  **gapDescription**: A concise, one-sentence explanation of the skill's importance for the role and whether the user is on track, needs improvement, or has a significant gap.
5.  **recommendedActions**: Provide 2-3 specific, actionable recommendations for how to bridge the gap (or advance further if already proficient). Format this as a markdown bulleted list.

Example for a 'Beginner' in Python aiming to be a 'Data Scientist':
- **gapDescription**: "Foundational Python skills are crucial for data manipulation; you have a significant gap to close to be job-ready."
- **recommendedActions**: 
  - Complete a foundational Python course on platforms like Coursera or freeCodeCamp.
  - Practice daily coding challenges on sites like HackerRank or LeetCode, focusing on data structures.
  - Build a small project, like a web scraper or a simple data analysis script, to apply your learning.

**User Profile:**
- **Career Goal:** {{{careerGoal}}}
- **User Skills:**
{{#each skillLevels}}
- **{{@key}}**: {{this}}
{{/each}}

Return the full analysis as an array of objects.
`,
});

const analyzeSkillGapsFlow = ai.defineFlow(
  {
    name: 'analyzeSkillGapsFlow',
    inputSchema: AnalyzeSkillGapsInputSchema,
    outputSchema: AnalyzeSkillGapsOutputSchema,
  },
  async (input) => {
    const { output } = await analyzeSkillGapsPrompt(input);
    return output!;
  }
);
