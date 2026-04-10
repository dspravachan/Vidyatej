import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

/**
 * AI Instance 1: Uses GEMINI_API_KEY
 * Purpose: Resume Analysis and Job Recommendations
 */
export const aiGemini = genkit({
  plugins: [googleAI({ apiKey: process.env.GEMINI_API_KEY })],
  model: 'googleai/gemini-2.5-flash',
});

/**
 * AI Instance 2: Uses GOOGLE_GENAI_API_KEY
 * Purpose: Skill Gap Analysis and Roadmap Generation
 */
export const aiGoogle = genkit({
  plugins: [googleAI({ apiKey: process.env.GOOGLE_GENAI_API_KEY })],
  model: 'googleai/gemini-2.5-flash',
});

// Default instance (backward compatibility)
export const ai = aiGoogle;
