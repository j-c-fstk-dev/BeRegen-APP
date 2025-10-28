'use client';

import { useState } from 'react';
import AiAssistant from "@/components/app/ai-assistant";
import type { Task, Habit } from '@/types';
import { useUser, useCollection, useMemoFirebase, useFirestore } from '@/firebase';
import { collection, query } from 'firebase/firestore';

export default function CoachPage() {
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

    return (
        <div className="md:col-span-12">
             <h1 className="font-headline text-3xl md:text-4xl text-foreground mb-4">AI Coach</h1>
            <AiAssistant tasks={tasks || []} habits={habits || []} />
        </div>
    )
}
