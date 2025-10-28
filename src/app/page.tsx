'use client';

import { useState, useMemo } from 'react';
import type { Task, Habit } from '@/types';
import { initialTasks, initialHabits } from '@/lib/data';
import AppHeader from '@/components/app/header';
import LifeGarden from '@/components/app/life-garden';
import MoodSlider from '@/components/app/mood-slider';
import TaskList from '@/components/app/task-list';
import HabitTracker from '@/components/app/habit-tracker';
import AiAssistant from '@/components/app/ai-assistant';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [habits, setHabits] = useState<Habit[]>(initialHabits);

  const completedTasksCount = useMemo(() => tasks.filter(task => task.completed).length, [tasks]);
  const totalTasksCount = tasks.length;
  const gardenProgress = totalTasksCount > 0 ? (completedTasksCount / totalTasksCount) * 100 : 0;

  const handleTaskUpdate = (updatedTasks: Task[]) => {
    setTasks(updatedTasks);
  };
  
  const handleHabitUpdate = (updatedHabits: Habit[]) => {
    setHabits(updatedHabits);
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="mx-auto grid w-full max-w-7xl gap-4 md:grid-cols-12">
          <div className="md:col-span-12">
            <h1 className="font-headline text-3xl md:text-4xl text-foreground">Your Regenerative Dashboard</h1>
          </div>
          
          <div className="md:col-span-4 flex flex-col gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Jardim da Vida</CardTitle>
              </CardHeader>
              <CardContent>
                <LifeGarden progress={gardenProgress} />
              </CardContent>
            </Card>
             <Card>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Adjust Mood</CardTitle>
              </CardHeader>
              <CardContent>
                <MoodSlider />
              </CardContent>
            </Card>
            <AiAssistant tasks={tasks} habits={habits} />
          </div>

          <div className="md:col-span-8 flex flex-col gap-4">
            <TaskList tasks={tasks} onTasksChange={handleTaskUpdate} />
            <HabitTracker habits={habits} onHabitsChange={handleHabitUpdate} />
          </div>
        </div>
      </main>
    </div>
  );
}
