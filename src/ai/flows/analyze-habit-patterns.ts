'use server';

/**
 * @fileOverview A habit pattern analysis AI agent.
 *
 * - analyzeHabitPatterns - A function that handles the habit pattern analysis process.
 * - AnalyzeHabitPatternsInput - The input type for the analyzeHabitPatterns function.
 * - AnalyzeHabitPatternsOutput - The return type for the analyzeHabitPatterns function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeHabitPatternsInputSchema = z.object({
  habits: z
    .string()
    .describe("A JSON string of the user's tracked habits, including categories (Environmental, Social, Personal), streak, tasks (and their completion status), and associated goal."),
});
export type AnalyzeHabitPatternsInput = z.infer<typeof AnalyzeHabitPatternsInputSchema>;

const AnalyzeHabitPatternsOutputSchema = z.object({
  insights: z.string().describe('Personalized insights on habit consistency, progress towards goals, and recommendations for improvement based on regenerative principles.'),
});
export type AnalyzeHabitPatternsOutput = z.infer<typeof AnalyzeHabitPatternsOutputSchema>;

export async function analyzeHabitPatterns(input: AnalyzeHabitPatternsInput): Promise<AnalyzeHabitPatternsOutput> {
  return analyzeHabitPatternsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeHabitPatternsPrompt',
  input: {schema: AnalyzeHabitPatternsInputSchema},
  output: {schema: AnalyzeHabitPatternsOutputSchema},
  prompt: `You are an AI coach specializing in regenerative living. Your role is to analyze a user's habit data to provide encouraging and actionable feedback.

  Analyze the following JSON data of the user's habits:
  {{habits}}

  Based on the data, provide personalized insights. Consider the following:
  1.  **Consistency**: Comment on their streaks. Are they consistent? Celebrate their longest streak.
  2.  **Progress**: How are their daily task completions contributing to their habits and overall goals?
  3.  **Balance**: Is there a good balance between Environmental, Social, and Personal habits?
  4.  **Recommendations**: Offer specific, gentle suggestions for improvement. If a habit has a low streak, suggest ways to make the tasks easier or more enjoyable. Suggest micro-tasks that align with their goals.

  Your tone should be supportive, empathetic, and motivating. Frame your feedback as a collaborative partner in their journey.
  `,
});

const analyzeHabitPatternsFlow = ai.defineFlow(
  {
    name: 'analyzeHabitPatternsFlow',
    inputSchema: AnalyzeHabitPatternsInputSchema,
    outputSchema: AnalyzeHabitPatternsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
