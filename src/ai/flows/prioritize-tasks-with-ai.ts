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
  context: z.string().describe('The current context of the user.'),
  goals: z.string().describe('The goals of the user.'),
});
export type PrioritizeTasksInput = z.infer<typeof PrioritizeTasksInputSchema>;

const PrioritizeTasksOutputSchema = z.object({
  prioritizedTasks: z
    .array(z.string())
    .describe('A list of prioritized tasks based on context and goals.'),
  reasoning: z
    .string()
    .describe('The AI reasoning behind the prioritization of tasks.'),
});
export type PrioritizeTasksOutput = z.infer<typeof PrioritizeTasksOutputSchema>;

export async function prioritizeTasksWithAI(input: PrioritizeTasksInput): Promise<PrioritizeTasksOutput> {
  return prioritizeTasksFlow(input);
}

const prioritizeTasksPrompt = ai.definePrompt({
  name: 'prioritizeTasksPrompt',
  input: {schema: PrioritizeTasksInputSchema},
  output: {schema: PrioritizeTasksOutputSchema},
  prompt: `You are an AI assistant designed to prioritize tasks based on user context and goals.

  Given the following tasks:
  {{#each tasks}}- {{this}}\n{{/each}}

  The user's current context is: {{context}}
  The user's goals are: {{goals}}

  Prioritize the tasks to best align with the user's goals and context, focusing on tasks that promote regenerative actions.
  Explain your reasoning for the prioritization.

  Output the prioritized tasks as a numbered list and then provide your reasoning.

  Example Output:
  Prioritized Tasks:
  1. Task 1
  2. Task 2
  ...

  Reasoning: Explanation of why the tasks were prioritized in this order.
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
