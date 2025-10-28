'use server';
/**
 * @fileOverview An AI agent that prioritizes tasks based on user context and goals, focusing on impactful regenerative actions.
 *
 * - prioritizeTasksWithAI - A function that handles the task prioritization process.
 * - PrioritizeTasksInput - The input type for the prioritizeTasksWithAI function.
 * - PrioritizeTasksOutput - The return type for the prioritizeTasksWithAI function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PrioritizeTasksInputSchema = z.object({
  tasks: z
    .array(z.string())
    .describe('A list of tasks to prioritize.'),
  context: z.string().describe('The current context of the user, including their goals and recent activities.'),
  goals: z.string().describe('The long-term regenerative goals of the user.'),
});
export type PrioritizeTasksInput = z.infer<typeof PrioritizeTasksInputSchema>;

const PrioritizeTasksOutputSchema = z.object({
  prioritizedTasks: z
    .array(z.string())
    .describe('A list of prioritized tasks based on context and goals.'),
  reasoning: z
    .string()
    .describe('The AI reasoning behind the prioritization of tasks, explaining how the order helps achieve goals.'),
});
export type PrioritizeTasksOutput = z.infer<typeof PrioritizeTasksOutputSchema>;

export async function prioritizeTasksWithAI(input: PrioritizeTasksInput): Promise<PrioritizeTasksOutput> {
  return prioritizeTasksFlow(input);
}

const prioritizeTasksPrompt = ai.definePrompt({
  name: 'prioritizeTasksPrompt',
  input: {schema: PrioritizeTasksInputSchema},
  output: {schema: PrioritizeTasksOutputSchema},
  prompt: `You are a goal manager and AI coach. Your purpose is to help the user achieve their regenerative goals by strategically prioritizing their daily tasks.

  Given the user's outstanding tasks, their current context, and their long-term goals, prioritize the tasks in a way that creates momentum and reinforces positive habits.

  Tasks to prioritize:
  {{#each tasks}}- {{this}}\n{{/each}}

  User's current context: {{context}}
  User's long-term goals: {{goals}}

  Your response should include the prioritized list of tasks and a clear, encouraging reasoning for why this order is effective for their regenerative journey. Think about which tasks build on each other or provide the biggest impact for the least effort to get them started.
`,
});

const prioritizeTasksFlow = ai.defineFlow(
  {
    name: 'prioritizeTasksFlow',
    inputSchema: PrioritizeTasksInputSchema,
    outputSchema: PrioritizeTasksOutputSchema,
  },
  async input => {
    const {output} = await prioritizeTasksPrompt(input);
    return output!;
  }
);
