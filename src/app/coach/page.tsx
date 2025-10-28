'use client';

import { useState } from 'react';
import AiAssistant from "@/components/app/ai-assistant";
import { initialHabits, initialTasks } from "@/lib/data";
import type { Task, Habit } from '@/types';

export default function CoachPage() {
    const [tasks, setTasks] = useState<Task[]>(initialTasks);
    const [habits, setHabits] = useState<Habit[]>(initialHabits);

    const handleTasksChange = (newTasks: Task[] | ((prev: Task[]) => Task[])) => {
        if (typeof newTasks === 'function') {
            setTasks(newTasks);
        } else {
            setTasks(newTasks);
        }
    };

    return (
        <div className="md:col-span-12">
             <h1 className="font-headline text-3xl md:text-4xl text-foreground mb-4">AI Coach</h1>
            <AiAssistant tasks={tasks} habits={initialHabits} onTasksChange={handleTasksChange} />
        </div>
    )
}
