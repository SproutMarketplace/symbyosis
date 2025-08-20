'use server';

/**
 * @fileOverview AI-powered keyword suggestion for uploaded data.
 *
 * - suggestKeywords - A function that suggests keywords based on image, description, and species data.
 * - SuggestKeywordsInput - The input type for the suggestKeywords function.
 * - SuggestKeywordsOutput - The return type for the suggestKeywords function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestKeywordsInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A photo related to the data, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  description: z.string().describe('The description of the data.'),
  speciesData: z.string().describe('Relevant species data, such as scientific articles, genetic information, locality/habitat data.'),
});
export type SuggestKeywordsInput = z.infer<typeof SuggestKeywordsInputSchema>;

const SuggestKeywordsOutputSchema = z.object({
  keywords: z.array(z.string()).describe('An array of suggested keywords.'),
});
export type SuggestKeywordsOutput = z.infer<typeof SuggestKeywordsOutputSchema>;

export async function suggestKeywords(input: SuggestKeywordsInput): Promise<SuggestKeywordsOutput> {
  return suggestKeywordsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestKeywordsPrompt',
  input: {schema: SuggestKeywordsInputSchema},
  output: {schema: SuggestKeywordsOutputSchema},
  prompt: `You are an AI assistant that suggests relevant keywords for tagging user-uploaded data related to plants and fungi.

  Based on the provided image, description, and species data, suggest a list of keywords that would help users efficiently tag their contributions and improve searchability for other users.

  Description: {{{description}}}
  Species Data: {{{speciesData}}}
  Image: {{media url=imageDataUri}}

  Provide only the keywords in an array format.
  `,
});

const suggestKeywordsFlow = ai.defineFlow(
  {
    name: 'suggestKeywordsFlow',
    inputSchema: SuggestKeywordsInputSchema,
    outputSchema: SuggestKeywordsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
