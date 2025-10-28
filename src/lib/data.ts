import type { Task, Habit } from '@/types';

export const initialTasks: Task[] = [
  { id: 'task-1', content: 'Start a compost bin', completed: true },
  { id: 'task-2', content: 'Research local volunteer opportunities', completed: false },
  { id: 'task-3', content: 'Plan a week of mindful meals', completed: false },
  { id: 'task-4', content: 'Switch to a reusable water bottle', completed: true },
  { id: 'task-5', content: 'Write a gratitude journal entry', completed: true },
];

export const initialHabits: Habit[] = [
  { id: 'habit-1', name: 'Compost scraps', category: 'Environmental', streak: 12, lastCompleted: new Date() },
  { id: 'habit-2', name: 'Use a reusable coffee cup', category: 'Environmental', streak: 35, lastCompleted: new Date() },
  { id: 'habit-3', name: 'Call a friend or family member', category: 'Social', streak: 5, lastCompleted: null },
  { id: 'habit-4', name: 'Perform a random act of kindness', category: 'Social', streak: 2, lastCompleted: new Date() },
  { id: 'habit-5', name: '5-minute meditation', category: 'Personal', streak: 28, lastCompleted: new Date() },
  { id: 'habit-6', name: 'Mindful breathing exercise', category: 'Personal', streak: 7, lastCompleted: null },
];
