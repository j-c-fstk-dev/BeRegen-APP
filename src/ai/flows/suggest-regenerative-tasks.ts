'use server';
/**
 * @fileOverview Suggests regenerative tasks based on user habits.
 *
 * - suggestRegenerativeTasks - A function that suggests regenerative tasks.
 * - SuggestRegenerativeTasksInput - The input type for the suggestRegenerativeTasks function.
 * - SuggestRegenerativeTasksOutput - The return type for the suggestRegenerativeTasks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRegenerativeTasksInputSchema = z.object({
  habits: z
    .string()
    .describe('A description of the users current habits and daily routine.'),
  mood: z.string().describe('The current mood of the user.'),
});
export type SuggestRegenerativeTasksInput = z.infer<typeof SuggestRegenerativeTasksInputSchema>;

const SuggestRegenerativeTasksOutputSchema = z.object({
  tasks: z
    .array(z.string())
    .describe(
      'A list of regenerative tasks the user can incorporate into their day, categorized as environmental, social, or personal well-being.'
    ),
});
export type SuggestRegenerativeTasksOutput = z.infer<typeof SuggestRegenerativeTasksOutputSchema>;

export async function suggestRegenerativeTasks(
  input: SuggestRegenerativeTasksInput
): Promise<SuggestRegenerativeTasksOutput> {
  return suggestRegenerativeTasksFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRegenerativeTasksPrompt',
  input: {schema: SuggestRegenerativeTasksInputSchema},
  output: {schema: SuggestRegenerativeTasksOutputSchema},
  prompt: `You are a helpful AI assistant designed to suggest regenerative tasks to users based on their habits and mood.

Analyze the user's habits and suggest small, regenerative tasks they can easily incorporate into their day to promote environmental, social, and personal well-being.

Consider the user's mood when suggesting tasks. If the user is in a calm mood, suggest tasks that are relaxing and peaceful. If the user is in an energetic mood, suggest tasks that are active and engaging.

Habits: {{{habits}}}
Mood: {{{mood}}}

Tasks:`,
});

const suggestRegenerativeTasksFlow = ai.defineFlow(
  {
    name: 'suggestRegenerativeTasksFlow',
    inputSchema: SuggestRegenerativeTasksInputSchema,
    outputSchema: SuggestRegenerativeTasksOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
