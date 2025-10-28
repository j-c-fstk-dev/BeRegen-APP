'use client';

import AiAssistant from "@/components/app/ai-assistant";
import { initialHabits, initialTasks } from "@/lib/data";

export default function CoachPage() {
    return (
        <div className="md:col-span-12">
             <h1 className="font-headline text-3xl md:text-4xl text-foreground mb-4">AI Coach</h1>
            <AiAssistant tasks={initialTasks} habits={initialHabits} />
        </div>
    )
}