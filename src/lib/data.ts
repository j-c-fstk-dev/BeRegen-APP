import type { Goal, Habit, Task } from '@/types';

// This file now defines the STATIC structure of Goals and Habits.
// The actual state (streaks, completion) is managed in Firestore.

const initialTasks: Task[] = [
    // Environmental
    { id: 'task-1', content: 'Use a reusable coffee cup', completed: false, habitId: 'habit-1' },
    { id: 'task-2', content: 'Use a reusable water bottle', completed: false, habitId: 'habit-1' },
    { id: 'task-3', content: 'Sort recycling properly', completed: false, habitId: 'habit-1' },

    { id: 'task-4', content: 'Eat a plant-based meal', completed: false, habitId: 'habit-2' },
    { id: 'task-5', content: 'Shop for local produce', completed: false, habitId: 'habit-2' },
    { id: 'task-6', content: 'Avoid food waste for one day', completed: false, habitId: 'habit-2' },
    
    // Social
    { id: 'task-7', content: 'Call a friend or family member', completed: false, habitId: 'habit-3' },
    { id: 'task-8', content: 'Perform a random act of kindness', completed: false, habitId: 'habit-3' },
    { id: 'task-9', content: 'Write a thank-you note', completed: false, habitId: 'habit-3' },

    { id: 'task-10', content: 'Learn about a local community issue', completed: false, habitId: 'habit-4' },
    { id: 'task-11', content: 'Support a local business', completed: false, habitId: 'habit-4' },
    { id: 'task-12', content: 'Share a positive news story', completed: false, habitId: 'habit-4' },

    // Personal
    { id: 'task-13', content: '5-minute meditation', completed: false, habitId: 'habit-5' },
    { id: 'task-14', content: 'Mindful breathing exercise (2 mins)', completed: false, habitId: 'habit-5' },
    { id: 'task-15', content: 'Jot down one thing you\'re grateful for', completed: false, habitId: 'habit-5' },

    { id: 'task-16', content: 'Go for a 15-minute walk in nature', completed: false, habitId: 'habit-6' },
    { id: 'task-17', content: 'Digital detox for 1 hour before bed', completed: false, habitId: 'habit-6' },
    { id: 'task-18', content: 'Read a chapter of a book', completed: false, habitId: 'habit-6' },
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

export const initialGoals: Goal[] = [
  {
    id: 'goal-1',
    name: 'Live a More Sustainable Life',
    description: 'Reduce my environmental impact through conscious daily actions.',
    habits: initialHabits.filter(h => h.goalId === 'goal-1').map(h => ({
        ...h,
        tasks: initialTasks.filter(t => t.habitId === h.id)
    }))
  },
  {
    id: 'goal-2',
    name: 'Improve Social Connections',
    description: 'Nurture relationships with friends and family.',
    habits: initialHabits.filter(h => h.goalId === 'goal-2').map(h => ({
        ...h,
        tasks: initialTasks.filter(t => t.habitId === h.id)
    }))
  },
  {
    id: 'goal-3',
    name: 'Cultivate Personal Well-being',
    description: 'Focus on mental and emotional health through mindfulness.',
    habits: initialHabits.filter(h => h.goalId === 'goal-3').map(h => ({
        ...h,
        tasks: initialTasks.filter(t => t.habitId === h.id)
    }))
  }
];

export const getInitialTasks = () => initialTasks;
export const getInitialHabits = () => initialHabits;
