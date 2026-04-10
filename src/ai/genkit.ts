import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

/**
 * AI Instance for Resume Analysis and Job Recommendations
 * Uses GEMINI_API_KEY
 */
const geminiKey = process.env.GEMINI_API_KEY;
export const aiGemini = genkit({
  plugins: [googleAI({ apiKey: geminiKey })],
  model: googleAI.model('gemini-2.5-flash'),
});

/**
 * AI Instance for Skill Gap Analysis and Roadmap Generation
 * Uses GOOGLE_GENAI_API_KEY (supports G00GLE typo)
 */
const googleKey = process.env.GOOGLE_GENAI_API_KEY || process.env.G00GLE_GENAI_API_KEY;
export const aiGoogle = genkit({
  plugins: [googleAI({ apiKey: googleKey })],
  model: googleAI.model('gemini-2.5-flash'),
});

// Default instance for general use
export const ai = aiGoogle;
