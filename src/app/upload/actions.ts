'use server';

import { suggestKeywords } from '@/ai/flows/suggest-keywords';
import type { SuggestKeywordsInput } from '@/ai/flows/suggest-keywords';

export async function suggestKeywordsAction(
  input: SuggestKeywordsInput
): Promise<{ keywords?: string[]; error?: string }> {
  try {
    const result = await suggestKeywords(input);
    if (result.keywords) {
      return { keywords: result.keywords };
    }
    return { error: 'Could not generate keywords. The result was empty.' };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred';
    return { error: `An unexpected error occurred while suggesting keywords: ${errorMessage}` };
  }
}
