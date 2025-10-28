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
};
