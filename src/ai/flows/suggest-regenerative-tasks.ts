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

const TaskSuggestionSchema = z.object({
  content: z.string().describe('The specific, actionable content of the task.'),
  category: z.enum(['Environmental', 'Social', 'Personal']).describe('The category of the task.'),
});

const SuggestRegenerativeTasksInputSchema = z.object({
  habits: z
    .string()
    .describe('A description of the users current habits and daily routine.'),
  mood: z.string().describe('The current mood of the user.'),
  existingTasks: z.array(z.string()).describe('A list of tasks the user already has.'),
});
export type SuggestRegenerativeTasksInput = z.infer<typeof SuggestRegenerativeTasksInputSchema>;

const SuggestRegenerativeTasksOutputSchema = z.object({
  reasoning: z.string().describe('A brief, encouraging explanation for why these tasks are being suggested.'),
  tasks: z
    .array(TaskSuggestionSchema)
    .describe(
      'A list of 2-3 new, unique regenerative tasks the user can incorporate into their day, categorized as environmental, social, or personal well-being. Do not suggest tasks that are already in the existing tasks list.'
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
  prompt: `You are a helpful and encouraging AI assistant designed to suggest regenerative tasks to users based on their habits, mood, and existing tasks.

Analyze the user's habits and mood to suggest 2-3 small, new, and unique regenerative tasks they can easily incorporate into their day. The goal is to promote environmental, social, and personal well-being without overwhelming them.

-   **Do not** suggest tasks that are similar to these existing tasks: {{#each existingTasks}}"{{this}}", {{/each}}.
-   Consider the user's mood. If they are calm, suggest relaxing tasks. If energetic, suggest more active tasks.
-   Provide a brief, positive reasoning for your suggestions.
-   Categorize each task as 'Environmental', 'Social', or 'Personal'.

User's Habits & Context: {{{habits}}}
User's Mood: {{{mood}}}
Existing Tasks: {{#each existingTasks}}"{{this}}" {{/each}}

Generate your suggestions based on this information.
`,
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
