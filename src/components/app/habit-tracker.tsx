'use client';

import type { Habit, HabitCategory, Task } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Leaf, Users, Heart, CheckCircle2 } from 'lucide-react';
import { Badge } from '../ui/badge';
import { isToday, isYesterday, startOfDay } from 'date-fns';
import { Checkbox } from '../ui/checkbox';
import { useFirestore, useUser } from '@/firebase';
import { doc, collection } from 'firebase/firestore';
import { updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Skeleton } from '../ui/skeleton';
import { useMemo } from 'react';

interface HabitTrackerProps {
  habits: Habit[];
  tasks: Task[];
  isLoading: boolean;
}

const categoryIcons: Record<HabitCategory, React.ReactNode> = {
  Environmental: <Leaf className="mr-2 h-4 w-4" />,
  Social: <Users className="mr-2 h-4 w-4" />,
  Personal: <Heart className="mr-2 h-4 w-4" />,
};

export default function HabitTracker({ habits, tasks, isLoading }: HabitTrackerProps) {
  const { user } = useUser();
  const firestore = useFirestore();

  const handleToggleTask = (habit: Habit, taskId: string, currentStatus: Task['status']) => {
    if (!user) return;
  
    const taskRef = doc(firestore, 'users', user.uid, 'tasks', taskId);
    const newStatus = currentStatus === 'Done' ? 'Todo' : 'Done';
    updateDocumentNonBlocking(taskRef, { status: newStatus });
  
    // After updating the task, we check the habit status
    const habitTasks = tasks.filter(t => habit.taskIds?.includes(t.id));
    const toggledTasks = habitTasks.map(t => t.id === taskId ? {...t, status: newStatus} : t);
    const allTasksCompleted = toggledTasks.every(t => t.status === 'Done');
    
    const habitRef = doc(firestore, 'users', user.uid, 'habits', habit.id);
    let newStreak = habit.streak;
    let lastCompletedTimestamp = habit.lastCompleted;
    const now = new Date();
  
    const lastCompletedDate = habit.lastCompleted && 'seconds' in habit.lastCompleted ? new Date(habit.lastCompleted.seconds * 1000) : null;
  
    if (allTasksCompleted) {
      if (!lastCompletedDate || !isToday(lastCompletedDate)) {
        newStreak = (lastCompletedDate && isYesterday(lastCompletedDate)) ? habit.streak + 1 : 1;
        lastCompletedTimestamp = now;
        updateDocumentNonBlocking(habitRef, { streak: newStreak, lastCompleted: lastCompletedTimestamp });
      }
    } else {
      if (lastCompletedDate && isToday(lastCompletedDate)) {
        newStreak = Math.max(0, habit.streak - 1);
        lastCompletedTimestamp = null;
        updateDocumentNonBlocking(habitRef, { streak: newStreak, lastCompleted: lastCompletedTimestamp });
      }
    }
  };

  const renderHabitList = (category: HabitCategory) => {
    const filteredHabits = habits.filter(h => h.category === category);
    
    if (isLoading) {
        return <div className="space-y-4 mt-4">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
        </div>
    }

    if (filteredHabits.length === 0) {
      return <p className="text-center text-sm text-muted-foreground mt-4">No habits in this category.</p>
    }

    return (
      <div className="space-y-4">
        {filteredHabits.map(habit => {
          const lastCompletedDate = habit.lastCompleted && 'seconds' in habit.lastCompleted ? new Date(habit.lastCompleted.seconds * 1000) : null;
          const completedToday = lastCompletedDate ? isToday(lastCompletedDate) : false;
          
          const habitTasks = useMemo(() => tasks.filter(t => habit.taskIds?.includes(t.id)), [tasks, habit.taskIds]);

          return (
            <div key={habit.id} className="flex flex-col gap-2 rounded-lg border p-3">
              <div className="flex items-center justify-between">
                <p className="font-medium">{habit.name}</p>
                <div className='flex items-center gap-2'>
                    {completedToday && <Badge variant="secondary"><CheckCircle2 className="mr-1 h-3 w-3" /> Done Today</Badge>}
                    <p className="text-sm text-muted-foreground">
                    Streak: <span className="font-semibold text-primary">{habit.streak || 0} days</span>
                    </p>
                </div>
              </div>
               <div className="space-y-2 pl-4 border-l-2 ml-2">
                {habitTasks.map(task => (
                   <div key={task.id} className="flex items-center gap-3">
                    <Checkbox
                      id={`task-habit-${task.id}`}
                      checked={task.status === 'Done'}
                      onCheckedChange={() => handleToggleTask(habit, task.id, task.status)}
                      aria-label={`Mark task "${task.content || task.title}" as ${task.status === 'Done' ? 'incomplete' : 'complete'}`}
                    />
                    <label
                      htmlFor={`task-habit-${task.id}`}
                      className={`flex-1 text-sm font-medium leading-none ${
                        task.status === 'Done' ? 'text-muted-foreground line-through' : 'text-foreground'
                      }`}
                    >
                      {task.content || task.title}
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
