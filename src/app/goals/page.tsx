'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { initialGoals } from '@/lib/data';
import { cn } from '@/lib/utils';
import type { Habit } from '@/types';
import { CheckCircle2, Circle, Target } from 'lucide-react';

export default function GoalsPage() {
  return (
    <div className="md:col-span-12">
      <h1 className="font-headline text-3xl md:text-4xl text-foreground mb-4">Your Goals</h1>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target />
            Define & Track Your Progress
          </CardTitle>
          <CardDescription>
            Here are the long-term regenerative goals you're working towards. Each goal is broken down into daily habits, and each habit is made of small, actionable tasks.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {initialGoals.length > 0 ? (
            <Accordion type="multiple" defaultValue={[initialGoals[0].id]} className="w-full">
              {initialGoals.map(goal => (
                <AccordionItem key={goal.id} value={goal.id}>
                  <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                    <div className="flex flex-col text-left">
                       <span>{goal.name}</span>
                       <span className="text-sm font-normal text-muted-foreground">{goal.description}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pl-4">
                    <h3 className="mb-2 font-medium text-md text-foreground">Associated Habits:</h3>
                    <div className="space-y-4">
                      {goal.habits.map(habit => (
                        <HabitDetail key={habit.id} habit={habit} />
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <p className="text-muted-foreground text-center">
              You haven&apos;t set any goals yet.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function HabitDetail({ habit }: { habit: Habit }) {
  const allTasksCompleted = habit.tasks.every(task => task.completed);

  return (
    <div className="flex flex-col gap-3 rounded-lg border p-4">
       <div className="flex items-center justify-between">
            <p className="font-semibold text-primary">{habit.name}</p>
            <div className='flex items-center gap-2'>
                <span className={cn(
                    "flex items-center text-xs font-medium px-2 py-1 rounded-full",
                    allTasksCompleted ? "bg-primary/10 text-primary" : "bg-secondary text-secondary-foreground"
                )}>
                    {allTasksCompleted ? <CheckCircle2 className="mr-1 h-3 w-3" /> : <Circle className="mr-1 h-3 w-3" />}
                    {allTasksCompleted ? "Completed" : "In Progress"}
                </span>
                <p className="text-sm text-muted-foreground">
                Streak: <span className="font-semibold text-primary">{habit.streak} days</span>
                </p>
            </div>
        </div>
      <div className="space-y-2 pl-2">
        <p className="text-sm font-medium text-muted-foreground">Daily Tasks:</p>
        <ul className="space-y-2">
          {habit.tasks.map(task => (
            <li key={task.id} className="flex items-center gap-3">
              {task.completed ? <CheckCircle2 className="h-4 w-4 text-primary" /> : <Circle className="h-4 w-4 text-muted-foreground" />}
              <span className={cn("text-sm", task.completed && "line-through text-muted-foreground")}>
                {task.content}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
