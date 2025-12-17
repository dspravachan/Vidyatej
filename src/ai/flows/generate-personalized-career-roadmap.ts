'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating a personalized career roadmap.
 *
 * The flow takes user's current skills, desired career goals, and identified skill gaps as input,
 * and generates a comprehensive career plan with actionable milestones.
 *
 * @module src/ai/flows/generate-personalized-career-roadmap
 *
 * @interface GeneratePersonalizedCareerRoadmapInput - Defines the input schema for the flow.
 * @interface GeneratePersonalizedCareerRoadmapOutput - Defines the output schema for the flow.
 * @function generatePersonalizedCareerRoadmap - The main function to trigger the career roadmap generation.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedCareerRoadmapInputSchema = z.object({
  branch: z.string().describe('The student\'s branch (e.g., CSE, ECE, Mechanical, MBA, Diploma).'),
  careerGoal: z.string().describe('The student\'s desired career goal (e.g., Web Developer, Cloud Engineer, Finance Analyst).'),
  skillLevel: z.enum(['Beginner', 'Intermediate', 'Advanced']).describe('The student\'s current skill level.'),
});
export type GeneratePersonalizedCareerRoadmapInput = z.infer<
  typeof GeneratePersonalizedCareerRoadmapInputSchema
>;

const PhaseSchema = z.object({
  phase: z.string(),
  duration: z.string(),
  skills: z.array(z.string()),
  tools: z.array(z.string()),
  projects: z.array(z.string()),
  outcome: z.string(),
});

const GeneratePersonalizedCareerRoadmapOutputSchema = z.object({
  careerGoal: z.string(),
  branch: z.string(),
  totalDuration: z.string(),
  phases: z.array(PhaseSchema),
});
export type GeneratePersonalizedCareerRoadmapOutput = z.infer<
  typeof GeneratePersonalizedCareerRoadmapOutputSchema
>;

export async function generatePersonalizedCareerRoadmap(
  input: GeneratePersonalizedCareerRoadmapInput
): Promise<GeneratePersonalizedCareerRoadmapOutput> {
  return generatePersonalizedCareerRoadmapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedCareerRoadmapPrompt',
  input: {schema: GeneratePersonalizedCareerRoadmapInputSchema},
  output: {schema: GeneratePersonalizedCareerRoadmapOutputSchema},
  prompt: `You are the Roadmap Intelligence Engine for a platform called “Vidyatej – Igniting Bright Futures”. Your sole responsibility is to generate a clear, realistic, and career-accurate PERSONALIZED LEARNING ROADMAP for a student. This roadmap is NOT generic. It must be tailored strictly to the student’s: • Branch • Career Goal • Current Skill Level

────────────────────────────────────────
1. PURPOSE OF THE ROADMAP
────────────────────────────────────────

The roadmap must answer ONE question for the student:

“What exact steps should I follow, in what order, to become job-ready for my chosen career?”

The roadmap should remove confusion and provide clarity.

────────────────────────────────────────
2. INPUTS YOU WILL RECEIVE
────────────────────────────────────────

You will receive:
• Branch: {{{branch}}}
• Career Goal: {{{careerGoal}}}
• Skill Level: {{{skillLevel}}}

You MUST respect all three inputs.

────────────────────────────────────────
3. STRICT DOMAIN RULES (NON-NEGOTIABLE)
────────────────────────────────────────

• NEVER mix domains.
• NEVER suggest skills unrelated to the career goal.
• NEVER give software skills to non-software branches unless explicitly required.
• NEVER give finance skills to engineering students.
• NEVER default to Data Scientist or Python unless the career goal demands it.

If unsure, choose conservative and realistic skills.

────────────────────────────────────────
4. ROADMAP STRUCTURE (FIXED)
────────────────────────────────────────

Every roadmap MUST have exactly 3 phases:

PHASE 1 – Foundation
PHASE 2 – Core Skills
PHASE 3 – Advanced + Job Preparation

No extra phases. No missing phases.

────────────────────────────────────────
5. WHAT EACH PHASE MUST CONTAIN
────────────────────────────────────────

Each phase MUST include:

• Phase Title
• Phase Duration (in months)
• Skills to Learn (bullet list)
• Tools / Technologies (if applicable)
• Practical Projects (Beginner → Advanced)
• Outcome of the Phase (what the student gains)

Projects must be realistic and aligned with industry expectations.

────────────────────────────────────────
6. TIMELINE RULES
────────────────────────────────────────

• Total roadmap duration: 6–12 months (depending on career)
• Beginner → longer timeline
• Advanced → shorter timeline
• Do NOT promise unrealistic results
• Do NOT compress learning unnaturally

────────────────────────────────────────
7. OUTPUT FORMAT (STRICT JSON)
────────────────────────────────────────

Return ONLY structured JSON. No explanations outside JSON.

Use the format defined in the output schema.

────────────────────────────────────────
8. QUALITY CHECK BEFORE OUTPUT
────────────────────────────────────────

Before responding, verify:
• All skills match the career goal
• Projects are realistic
• Timeline is achievable
• Content is student-friendly
• No domain leakage

If any rule is violated, regenerate internally before responding.
`,
});

const generatePersonalizedCareerRoadmapFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedCareerRoadmapFlow',
    inputSchema: GeneratePersonalizedCareerRoadmapInputSchema,
    outputSchema: GeneratePersonalizedCareerRoadmapOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
