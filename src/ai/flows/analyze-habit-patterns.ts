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
    .describe("A JSON string containing the user's tracked habits, including categories (environmental, social, personal) and frequency."),
});
export type AnalyzeHabitPatternsInput = z.infer<typeof AnalyzeHabitPatternsInputSchema>;

const AnalyzeHabitPatternsOutputSchema = z.object({
  insights: z.string().describe('Personalized insights and recommendations for improving the user routine to be more aligned with regenerative principles.'),
});
export type AnalyzeHabitPatternsOutput = z.infer<typeof AnalyzeHabitPatternsOutputSchema>;

export async function analyzeHabitPatterns(input: AnalyzeHabitPatternsInput): Promise<AnalyzeHabitPatternsOutput> {
  return analyzeHabitPatternsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeHabitPatternsPrompt',
  input: {schema: AnalyzeHabitPatternsInputSchema},
  output: {schema: AnalyzeHabitPatternsOutputSchema},
  prompt: `You are an AI assistant designed to analyze user habits and provide personalized insights and recommendations for improvement based on regenerative principles.

  Analyze the following habits:
  {{habits}}

  Provide insights and recommendations on how the user can improve their routine to be more aligned with regenerative principles, covering environmental, social, and personal well-being aspects.
  The habits are formatted as a JSON string. Use examples from their existing habits to suggest regenerative micro-tasks.
  Consider suggesting ways to improve their habits in the categories of environmental, social and personal.`,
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
