import type { Goal, Habit, Task } from '@/types';

// This file now defines the STATIC structure of Goals and Habits.
// The actual state (streaks, completion) is managed in Firestore.

const initialTasks: Omit<Task, 'id' | 'createdAt' | 'completed' | 'content' | 'dueDate' | 'priority' | 'tags' | 'status'> & { habitId: string, taskId: string, title: string }[] = [
    // Environmental
    { taskId: 'task-1', title: 'Use a reusable coffee cup', habitId: 'habit-1' },
    { taskId: 'task-2', title: 'Use a reusable water bottle', habitId: 'habit-1' },
    { taskId: 'task-3', title: 'Sort recycling properly', habitId: 'habit-1' },

    { taskId: 'task-4', title: 'Eat a plant-based meal', habitId: 'habit-2' },
    { taskId: 'task-5', title: 'Shop for local produce', habitId: 'habit-2' },
    { taskId: 'task-6', title: 'Avoid food waste for one day', habitId: 'habit-2' },
    
    // Social
    { taskId: 'task-7', title: 'Call a friend or family member', habitId: 'habit-3' },
    { taskId: 'task-8', title: 'Perform a random act of kindness', habitId: 'habit-3' },
    { taskId: 'task-9', title: 'Write a thank-you note', habitId: 'habit-3' },

    { taskId: 'task-10', title: 'Learn about a local community issue', habitId: 'habit-4' },
    { taskId: 'task-11', title: 'Support a local business', habitId: 'habit-4' },
    { taskId: 'task-12', title: 'Share a positive news story', habitId: 'habit-4' },

    // Personal
    { taskId: 'task-13', title: '5-minute meditation', habitId: 'habit-5' },
    { taskId: 'task-14', title: 'Mindful breathing exercise (2 mins)', habitId: 'habit-5' },
    { taskId: 'task-15', title: 'Jot down one thing you\'re grateful for', habitId: 'habit-5' },

    { taskId: 'task-16', title: 'Go for a 15-minute walk in nature', habitId: 'habit-6' },
    { taskId: 'task-17', title: 'Digital detox for 1 hour before bed', habitId: 'habit-6' },
    { taskId: 'task-18', title: 'Read a chapter of a book', habitId: 'habit-6' },
];


const initialHabits: Omit<Habit, 'tasks'>[] = [
  { 
    id: 'habit-1', 
    name: 'Reduce Daily Waste', 
    category: 'Environmental', 
    streak: 0, 
    lastCompleted: null, 
    goalId: 'goal-1',
    taskIds: ['task-1', 'task-2', 'task-3'],
  },
  { 
    id: 'habit-2', 
    name: 'Mindful Eating', 
    category: 'Environmental', 
    streak: 0, 
    lastCompleted: null, 
    goalId: 'goal-1',
    taskIds: ['task-4', 'task-5', 'task-6'],
  },
  { 
    id: 'habit-3', 
    name: 'Connect with Loved Ones', 
    category: 'Social', 
    streak: 0, 
    lastCompleted: null,
    goalId: 'goal-2',
    taskIds: ['task-7', 'task-8', 'task-9'],
  },
  { 
    id: 'habit-4', 
    name: 'Engage with Community', 
    category: 'Social', 
    streak: 0, 
    lastCompleted: null,
    goalId: 'goal-2',
    taskIds: ['task-10', 'task-11', 'task-12'],
  },
  { 
    id: 'habit-5', 
    name: 'Daily Mindfulness', 
    category: 'Personal', 
    streak: 0, 
    lastCompleted: null,
    goalId: 'goal-3',
    taskIds: ['task-13', 'task-14', 'task-15'],
  },
   { 
    id: 'habit-6', 
    name: 'Connect with Nature & Self', 
    category: 'Personal', 
    streak: 0, 
    lastCompleted: null,
    goalId: 'goal-3',
    taskIds: ['task-16', 'task-17', 'task-18'],
  },
];

export const initialGoals: Omit<Goal, 'habits'> & { habits: Omit<Habit, 'tasks'>[] }[] = [
  {
    id: 'goal-1',
    name: 'Live a More Sustainable Life',
    description: 'Reduce my environmental impact through conscious daily actions.',
    habits: initialHabits.filter(h => h.goalId === 'goal-1')
  },
  {
    id: 'goal-2',
    name: 'Improve Social Connections',
    description: 'Nurture relationships with friends and family.',
    habits: initialHabits.filter(h => h.goalId === 'goal-2')
  },
  {
    id: 'goal-3',
    name: 'Cultivate Personal Well-being',
    description: 'Focus on mental and emotional health through mindfulness.',
    habits: initialHabits.filter(h => h.goalId === 'goal-3')
  }
];

export const getInitialTasks = () => initialTasks.map(t => ({
    id: t.taskId,
    title: t.title,
    content: '',
    completed: false,
    habitId: t.habitId,
    priority: 'medium',
    tags: [],
    dueDate: null,
    createdAt: new Date(),
    status: 'Todo',
}));

export const getInitialHabits = () => initialHabits;
