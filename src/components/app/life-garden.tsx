'use client';

import type { Habit, HabitCategory, Task } from '@/types';
import { GardenPlant } from '../icons/garden-plant';

interface LifeGardenProps {
  habits: Habit[];
  tasks: Task[];
}

const GARDEN_SIZE = 9;

const categoryOrder: HabitCategory[] = [
  'Environmental',
  'Personal',
  'Social',
  'Environmental',
  'Personal',
  'Social',
  'Environmental',
  'Personal',
  'Social',
];

export default function LifeGarden({ habits, tasks }: LifeGardenProps) {

  const getCategoryProgress = (category: HabitCategory): number => {
    const categoryHabits = habits.filter(h => h.category === category);
    if (categoryHabits.length === 0) return 0;

    const categoryTaskIds = categoryHabits.flatMap(h => h.taskIds);
    const categoryTasks = tasks.filter(t => categoryTaskIds.includes(t.id));
    const completedCategoryTasks = categoryTasks.filter(t => t.completed).length;
    
    return categoryTasks.length > 0 ? (completedCategoryTasks / categoryTasks.length) * 100 : 0;
  }

  const totalProgress = habits.length > 0 
    ? (getCategoryProgress('Environmental') + getCategoryProgress('Social') + getCategoryProgress('Personal')) / 3
    : 0;

  const bloomingPlants = Math.floor((totalProgress / 100) * GARDEN_SIZE);

  return (
    <div className="flex flex-col items-center justify-center gap-4 p-4 rounded-lg">
      <p className="text-sm text-muted-foreground text-center">Your garden flourishes as you complete regenerative actions across all areas of your life.</p>
      <div className="grid grid-cols-3 gap-4">
        {Array.from({ length: GARDEN_SIZE }).map((_, index) => {
          const category = categoryOrder[index];
          const categoryProgress = getCategoryProgress(category);
          // The plant should bloom if its own category has made some progress and the overall bloom count has reached it.
          const isBlooming = index < bloomingPlants && categoryProgress > 0;
          
          return (
            <GardenPlant
              key={index}
              category={category}
              isBlooming={isBlooming}
              className="w-16 h-16"
              aria-label={isBlooming ? `A blooming ${category} plant` : `A ${category} plant sprout`}
            />
          );
        })}
      </div>
      <div className="w-full text-center">
        <p className="text-lg font-medium text-foreground">{Math.round(totalProgress)}% Complete</p>
        <p className="text-xs text-muted-foreground">{bloomingPlants} of {GARDEN_SIZE} plants blooming</p>
      </div>
    </div>
  );
}
