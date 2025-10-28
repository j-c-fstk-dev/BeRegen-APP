'use client';

import { useMemo } from 'react';
import type { Task, Habit } from '@/types';
import LifeGarden from '@/components/app/life-garden';
import MoodSlider from '@/components/app/mood-slider';
import TaskList from '@/components/app/task-list';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useState } from 'react';
import HabitTracker from '@/components/app/habit-tracker';
import { useUser, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { useFirestore } from '@/firebase/provider';
import { initialGoals } from '@/lib/data'; // Keep goals static for now

export default function DashboardPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const tasksQuery = useMemoFirebase(
    () =>
      user ? query(collection(firestore, 'users', user.uid, 'tasks')) : null,
    [firestore, user]
  );
  const { data: tasks, isLoading: isLoadingTasks } = useCollection<Task>(tasksQuery);

  const habitsQuery = useMemoFirebase(
    () =>
      user ? query(collection(firestore, 'users', user.uid, 'habits')) : null,
    [firestore, user]
  );
  const { data: habits, isLoading: isLoadingHabits } = useCollection<Habit>(habitsQuery);


  const completedTasksCount = useMemo(() => tasks?.filter(task => task.completed).length ?? 0, [tasks]);
  const totalTasksCount = tasks?.length ?? 0;
  const gardenProgress = totalTasksCount > 0 ? (completedTasksCount / totalTasksCount) * 100 : 0;

  return (
    <>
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
      </div>

      <div className="md:col-span-8 flex flex-col gap-4">
        <TaskList tasks={tasks || []} isLoading={isLoadingTasks} />
        <HabitTracker habits={habits || []} tasks={tasks || []} isLoading={isLoadingHabits} />
      </div>
    </>
  );
}
