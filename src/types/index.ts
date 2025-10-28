export type Task = {
  id: string;
  content: string;
  completed: boolean;
};

export type HabitCategory = 'Environmental' | 'Social' | 'Personal';

export type Habit = {
  id: string;
  name: string;
  category: HabitCategory;
  streak: number;
  lastCompleted: Date | null;
  tasks: Task[]; // Habits are now composed of tasks
  goalId: string;
};

export type Goal = {
    id: string;
    name: string;
    description: string;
    habits: Habit[];
}
