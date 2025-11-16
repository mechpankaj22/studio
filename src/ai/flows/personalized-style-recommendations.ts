// This is a server-side file.
'use server';

/**
 * @fileOverview Provides personalized style recommendations for handbags based on user preferences and browsing history.
 *
 * - getPersonalizedRecommendations - A function that takes user preferences and browsing history to suggest handbags.
 * - PersonalizedRecommendationsInput - The input type for the getPersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the getPersonalizedRecommendations function, listing recommended handbags.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  userPreferences: z
    .string()
    .describe('A description of the user preferences.'),
  browsingHistory: z
    .string()
    .describe('A summary of the user browsing history on the website.'),
});

export type PersonalizedRecommendationsInput = z.infer<
  typeof PersonalizedRecommendationsInputSchema
>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      name: z.string().describe('Name of the handbag.'),
      description: z.string().describe('Brief description of the handbag.'),
      imageUrl: z.string().describe('URL of the handbag image.'),
      styleTags: z.array(z.string()).describe('Style tags associated with the handbag.'),
    })
  ).describe('A list of recommended handbags based on user preferences and browsing history.'),
});

export type PersonalizedRecommendationsOutput = z.infer<
  typeof PersonalizedRecommendationsOutputSchema
>;

export async function getPersonalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return personalizedStyleRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedStyleRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are a personal stylist for a luxury fashion brand. Based on the user's preferences and browsing history, recommend handbags that they might like.

User Preferences: {{{userPreferences}}}
Browsing History: {{{browsingHistory}}}

Here are some example handbags:
[ 
  {
    "name": "Lady Dior",
    "description": "The iconic Lady Dior handbag epitomizes Dior's vision of elegance and beauty.",
    "imageUrl": "/images/lady-dior.jpg",
    "styleTags": ["elegant", "classic"]
  },
  {
    "name": "Dior Saddle",
    "description": "The Dior Saddle bag is recognizable at a glance. It showcases the House's unique heritage.",
    "imageUrl": "/images/dior-saddle.jpg",
    "styleTags": ["bohemian", "street style"]
  }
]

Recommend handbags based on the user's taste:
`, 
});

const personalizedStyleRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedStyleRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
