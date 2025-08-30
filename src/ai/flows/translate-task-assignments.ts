'use server';

/**
 * @fileOverview A translation AI agent for task assignments and communications.
 *
 * - translateTaskAssignment - A function that translates task assignments.
 * - TranslateTaskAssignmentInput - The input type for the translateTaskAssignment function.
 * - TranslateTaskAssignmentOutput - The return type for the translateTaskAssignment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateTaskAssignmentInputSchema = z.object({
  text: z.string().describe('The text to translate.'),
  targetLanguage: z.string().describe('The target language for the translation.'),
});
export type TranslateTaskAssignmentInput = z.infer<typeof TranslateTaskAssignmentInputSchema>;

const TranslateTaskAssignmentOutputSchema = z.object({
  translatedText: z.string().describe('The translated text.'),
});
export type TranslateTaskAssignmentOutput = z.infer<typeof TranslateTaskAssignmentOutputSchema>;

export async function translateTaskAssignment(input: TranslateTaskAssignmentInput): Promise<TranslateTaskAssignmentOutput> {
  return translateTaskAssignmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'translateTaskAssignmentPrompt',
  input: {schema: TranslateTaskAssignmentInputSchema},
  output: {schema: TranslateTaskAssignmentOutputSchema},
  prompt: `Translate the following text to {{targetLanguage}}:

{{{text}}}`, config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  }
});

const translateTaskAssignmentFlow = ai.defineFlow(
  {
    name: 'translateTaskAssignmentFlow',
    inputSchema: TranslateTaskAssignmentInputSchema,
    outputSchema: TranslateTaskAssignmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
