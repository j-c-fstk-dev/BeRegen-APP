import type { Timestamp } from 'firebase/firestore';

export type Task = {
  id: string;
  content: string;
  completed: boolean;
  createdAt?: Date | Timestamp;
  habitId?: string;
};

export type HabitCategory = 'Environmental' | 'Social' | 'Personal';

export type Habit = {
  id: string;
  name: string;
  category: HabitCategory;
  streak: number;
  lastCompleted: Timestamp | Date | null;
  taskIds: string[]; // Reference tasks by ID
  tasks: Task[]; // Keep this for easier access in the UI, but it won't be in Firestore
  goalId: string;
};

export type Goal = {
    id: string;
    name: string;
    description: string;
    habits: Habit[];
}
