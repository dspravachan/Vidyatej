"use server";
/**
 * @fileOverview This file defines a Genkit flow for generating a comprehensive career roadmap.
 */

import { aiGoogle as ai } from "@/ai/genkit";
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
  config: {
    safetySettings: [
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
    ],
  },
  prompt: `You are an expert career coach, providing personalized career roadmaps for students.

  Based on the following information, generate a comprehensive career roadmap:

  Stream: {{{stream}}}
  Branch/Specialization: {{{branch}}}
  Year of Study: {{{yearOfStudy}}}
  Career Goal: {{{careerGoal}}}
  Expected Salary Range: {{{expectedSalaryRange}}}
  Skill Levels: {{{skillLevels}}}
  Skill Gap Analysis: {{#if skillGapAnalysis}} {{{skillGapAnalysis}}} {{else}} No skill gap analysis provided. {{/if}}

  The roadmap should include the following sections:
  - Motivational Nudge
  - Skills & Tools to Master
  - Estimated Timeline (Phase-by-phase)
  - Weekly Planner
  - Certification Bank
  - Project Ideas
  - Resume Outline
  - Interview Questions
  - Career Growth Paths
  - Job Market Insights

  Ensure the roadmap is detailed, actionable, and tailored to the user's specific situation.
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
    if (!output) {
      throw new Error('AI failed to generate the career roadmap.');
    }
    return output;
  }
);
