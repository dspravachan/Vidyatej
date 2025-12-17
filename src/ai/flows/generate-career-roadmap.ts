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
  prompt: `You are an expert career coach, providing personalized career roadmaps for students.

  Based on the following information, generate a comprehensive career roadmap:

  Stream: {{{stream}}}
  Branch/Specialization: {{{branch}}}
  Year of Study: {{{yearOfStudy}}}
  Career Goal: {{{careerGoal}}}
  Expected Salary Range: {{{expectedSalaryRange}}}
  Skill Levels: {{{JSON.stringify skillLevels}}}
  Skill Gap Analysis: {{#if skillGapAnalysis}} {{{JSON.stringify skillGapAnalysis}}} {{else}} No skill gap analysis provided. {{/if}}

  The roadmap should include the following sections:

  - **Motivational Nudge:** A short, encouraging message to inspire the user.
  - **Skills & Tools to Master:** A list of essential skills and tools for their chosen career.
  - **Estimated Timeline:** A phase-by-phase timeline with estimated start and end dates for each phase, and specific tasks to complete in each phase. Calculate dates dynamically from the current date.
  - **Weekly Planner:** A list of tasks for the user to include in their weekly planner.
  - **Certification Bank:** A list of relevant certifications that would boost their profile.
  - **Project Ideas:** Project ideas tailored to their career goal and salary expectation. The difficulty of projects should align to the user's skill level.
  - **Resume Outline:** An outline of the key sections to include in their resume.
  - **Interview Questions:** Common interview questions for the specified career goal.
  - **Career Growth Paths:** Potential career growth paths after achieving their initial career goal.
  - **Job Market Insights:** Insights into the current job market, including demand and salary trends.

  Ensure the roadmap is detailed, actionable, and tailored to the user's specific situation.  The goal is to provide a clear path for them to achieve their career aspirations.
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
