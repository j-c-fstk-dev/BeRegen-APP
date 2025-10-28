import type { Goal, Habit, Task } from '@/types';

export const initialGoals: Goal[] = [
  {
    id: 'goal-1',
    name: 'Live a More Sustainable Life',
    description: 'Reduce my environmental impact through conscious daily actions.',
    habits: [
      { 
        id: 'habit-1', 
        name: 'Reduce Waste', 
        category: 'Environmental', 
        streak: 12, 
        lastCompleted: new Date(), 
        goalId: 'goal-1',
        tasks: [
          { id: 'task-1', content: 'Start a compost bin', completed: true },
          { id: 'task-4', content: 'Switch to a reusable water bottle', completed: true },
          { id: 'habit-1-task-1', content: 'Use a reusable coffee cup', completed: false },
        ]
      },
    ]
  },
  {
    id: 'goal-2',
    name: 'Improve Social Connections',
    description: 'Nurture relationships with friends and family.',
    habits: [
       { 
        id: 'habit-3', 
        name: 'Connect with Loved Ones', 
        category: 'Social', 
        streak: 5, 
        lastCompleted: null,
        goalId: 'goal-2',
        tasks: [
          { id: 'task-2', content: 'Research local volunteer opportunities', completed: false },
          { id: 'habit-3-task-1', content: 'Call a friend or family member', completed: false },
          { id: 'habit-4-task-1', content: 'Perform a random act of kindness', completed: false },
        ]
      },
    ]
  },
  {
    id: 'goal-3',
    name: 'Cultivate Personal Well-being',
    description: 'Focus on mental and emotional health through mindfulness.',
    habits: [
      { 
        id: 'habit-5', 
        name: 'Practice Mindfulness', 
        category: 'Personal', 
        streak: 28, 
        lastCompleted: new Date(),
        goalId: 'goal-3',
        tasks: [
          { id: 'task-3', content: 'Plan a week of mindful meals', completed: false },
          { id: 'task-5', content: 'Write a gratitude journal entry', completed: true },
          { id: 'habit-5-task-1', content: '5-minute meditation', completed: false },
          { id: 'habit-6-task-1', content: 'Mindful breathing exercise', completed: false },
        ]
      },
    ]
  }
];


// These are now derived from goals for a single source of truth.
export const initialHabits: Habit[] = initialGoals.flatMap(g => g.habits);
export const initialTasks: Task[] = initialGoals.flatMap(g => g.habits).flatMap(h => h.tasks);