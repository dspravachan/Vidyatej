"use server";
/**
 * @fileOverview This file defines a Genkit flow for generating a comprehensive career roadmap.
 */

import { ai } from "@/ai/genkit";
import { GenerateCareerRoadmapInputSchema, GenerateCareerRoadmapOutputSchema, type GenerateCareerRoadmapInput, type GenerateCareerRoadmapOutput } from "@/lib/types";


export async function generateCareerRoadmap(
  input: GenerateCareerRoadmapInput
): Promise<GenerateCareerRoadmapOutput> {
  return generateCareerRoadmapFlow(input);
}

const prompt = ai.definePrompt({
  name: "generateCareerRoadmapPrompt",
  input: { schema: GenerateCareerRoadmapInputSchema },
  output: { schema: GenerateCareerRoadmapOutputSchema },
  prompt: `
        You are Vidyatej, an AI career mentor. Generate a comprehensive, personalized career roadmap based on the student's profile and skill gap analysis.

        Student Profile:
        - Stream: {{{stream}}}
        - Branch: {{{branch}}}
        - Year of Study: {{{yearOfStudy}}}
        - Career Goal: {{{careerGoal}}}
        - Expected Salary: {{{expectedSalaryRange}}}
        - Self-Assessed Skills:
        {{#each skillLevels}}
        - {{@key}}: {{this}}
        {{/each}}

        Skill Gap Analysis:
        {{#each skillGapAnalysis}}
        - {{skill}}: You are at a {{currentLevel}} level, but the industry requires a {{targetLevel}} level. Suggestion: "{{recommendedActions}}"
        {{/each}}

        Generate a detailed roadmap covering all sections in the output schema. Be encouraging, specific, and actionable.
    `,
});

const generateCareerRoadmapFlow = ai.defineFlow(
  {
    name: "generateCareerRoadmapFlow",
    inputSchema: GenerateCareerRoadmapInputSchema,
    outputSchema: GenerateCareerRoadmapOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
