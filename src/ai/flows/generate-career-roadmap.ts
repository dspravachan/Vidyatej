"use server";
/**
 * @fileOverview This file defines a Genkit flow for generating a comprehensive career roadmap.
 */

import { ai } from "@/ai/genkit";
import { z } from "genkit";

const SkillLevel = z.enum(["Beginner", "Intermediate", "Advanced"]);
const SkillLevelMap = z.record(SkillLevel);
type SkillLevelMap = z.infer<typeof SkillLevelMap>;

const SkillGap = z.object({
  skill: z.string(),
  userLevel: SkillLevel,
  benchmarkLevel: SkillLevel,
  gap: z.number(),
  suggestion: z.string(),
});
type SkillGap = z.infer<typeof SkillGap>;

export const GenerateCareerRoadmapInputSchema = z.object({
  stream: z.string(),
  branch: z.string(),
  yearOfStudy: z.string(),
  careerGoal: z.string(),
  expectedSalaryRange: z.string(),
  skillLevels: SkillLevelMap,
  skillGapAnalysis: z.array(SkillGap),
});
export type GenerateCareerRoadmapInput = z.infer<
  typeof GenerateCareerRoadmapInputSchema
>;

const TimelinePhaseSchema = z.object({
  phase: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  tasks: z.array(z.string()),
});

export const GenerateCareerRoadmapOutputSchema = z.object({
  motivationalNudge: z.string(),
  skillsToMaster: z.array(z.string()),
  toolsToMaster: z.array(z.string()),
  estimatedTimeline: z.array(TimelinePhaseSchema),
  weeklyPlanner: z.array(z.string()),
  certificationBank: z.array(z.string()),
  projectIdeas: z.array(z.string()),
  resumeOutline: z.array(z.string()),
  interviewQuestions: z.array(z.string()),
  careerGrowthPaths: z.array(z.string()),
  jobMarketInsights: z.string(),
});
export type GenerateCareerRoadmapOutput = z.infer<
  typeof GenerateCareerRoadmapOutputSchema
>;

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
        - {{skill}}: You are at a {{userLevel}} level, but the industry requires a {{benchmarkLevel}} level. Suggestion: "{{suggestion}}"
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
