'use client';

import type { Habit, HabitCategory, Task } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Leaf, Users, Heart, CheckCircle2 } from 'lucide-react';
import { Badge } from '../ui/badge';
import { isToday, isYesterday } from 'date-fns';
import { Checkbox } from '../ui/checkbox';

interface HabitTrackerProps {
  habits: Habit[];
  onHabitsChange: (habits: Habit[]) => void;
}

const categoryIcons: Record<HabitCategory, React.ReactNode> = {
  Environmental: <Leaf className="mr-2 h-4 w-4" />,
  Social: <Users className="mr-2 h-4 w-4" />,
  Personal: <Heart className="mr-2 h-4 w-4" />,
};

export default function HabitTracker({ habits, onHabitsChange }: HabitTrackerProps) {
  
  const handleToggleTask = (habitId: string, taskId: string) => {
    const updatedHabits = habits.map(habit => {
      if (habit.id === habitId) {
        const updatedTasks = habit.tasks.map(task => 
          task.id === taskId ? { ...task, completed: !task.completed } : task
        );
        const allTasksCompleted = updatedTasks.every(t => t.completed);
        const now = new Date();
        
        let newStreak = habit.streak;
        let lastCompleted = habit.lastCompleted;

        if (allTasksCompleted) {
          // If not already completed today, update streak and date
          if (!habit.lastCompleted || !isToday(habit.lastCompleted)) {
             newStreak = (habit.lastCompleted && isYesterday(habit.lastCompleted)) ? habit.streak + 1 : 1;
             lastCompleted = now;
          }
        } else {
            // If we are un-checking a task, and the habit was completed today,
            // we need to reverse the streak logic
            if(habit.lastCompleted && isToday(habit.lastCompleted)) {
                // This is a simplification. A more robust logic would check the previous day's completion.
                newStreak = Math.max(0, habit.streak - 1); 
                lastCompleted = null; // Or set to yesterday if you have that info
            }
        }
        
        return { ...habit, tasks: updatedTasks, streak: newStreak, lastCompleted };
      }
      return habit;
    });
    onHabitsChange(updatedHabits);
  };

  const renderHabitList = (category: HabitCategory) => {
    const filteredHabits = habits.filter(h => h.category === category);
    
    if (filteredHabits.length === 0) {
      return <p className="text-center text-sm text-muted-foreground mt-4">No habits in this category.</p>
    }

    return (
      <div className="space-y-4">
        {filteredHabits.map(habit => {
          const completedToday = habit.lastCompleted ? isToday(habit.lastCompleted) : false;
          return (
            <div key={habit.id} className="flex flex-col gap-2 rounded-lg border p-3">
              <div className="flex items-center justify-between">
                <p className="font-medium">{habit.name}</p>
                <div className='flex items-center gap-2'>
                    {completedToday && <Badge variant="secondary"><CheckCircle2 className="mr-1 h-3 w-3" /> Done Today</Badge>}
                    <p className="text-sm text-muted-foreground">
                    Streak: <span className="font-semibold text-primary">{habit.streak} days</span>
                    </p>
                </div>
              </div>
               <div className="space-y-2 pl-4 border-l-2 ml-2">
                {habit.tasks.map(task => (
                   <div key={task.id} className="flex items-center gap-3">
                    <Checkbox
                      id={`task-${task.id}`}
                      checked={task.completed}
                      onCheckedChange={() => handleToggleTask(habit.id, task.id)}
                      aria-label={`Mark task "${task.content}" as ${task.completed ? 'incomplete' : 'complete'}`}
                    />
                    <label
                      htmlFor={`task-${task.id}`}
                      className={`flex-1 text-sm font-medium leading-none ${
                        task.completed ? 'text-muted-foreground line-through' : 'text-foreground'
                      }`}
                    >
                      {task.content}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Habit Tracker</CardTitle>
        <CardDescription>Complete all tasks to fulfill your daily habit.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="Environmental" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="Environmental">
              {categoryIcons.Environmental} Environmental
            </TabsTrigger>
            <TabsTrigger value="Social">
              {categoryIcons.Social} Social
            </TabsTrigger>
            <TabsTrigger value="Personal">
              {categoryIcons.Personal} Personal
            </TabsTrigger>
          </TabsList>
          <TabsContent value="Environmental" className="mt-4">
            {renderHabitList('Environmental')}
          </TabsContent>
          <TabsContent value="Social" className="mt-4">
            {renderHabitList('Social')}
          </TabsContent>
          <TabsContent value="Personal" className="mt-4">
            {renderHabitList('Personal')}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
