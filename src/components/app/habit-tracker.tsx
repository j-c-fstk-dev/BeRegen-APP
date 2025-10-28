'use client';

import type { Habit, HabitCategory } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Leaf, Users, Heart, CheckCircle2 } from 'lucide-react';
import { Badge } from '../ui/badge';
import { isToday, isYesterday } from 'date-fns';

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
  const handleCompleteHabit = (habitId: string) => {
    onHabitsChange(
      habits.map(h => {
        if (h.id === habitId) {
          const now = new Date();
          // If last completed was not today, increment streak
          const newStreak = h.lastCompleted && isYesterday(h.lastCompleted) ? h.streak + 1 : 1;
          return { ...h, streak: newStreak, lastCompleted: now };
        }
        return h;
      })
    );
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
            <div key={habit.id} className="flex items-center gap-4 rounded-lg border p-3">
              <div className="flex-1">
                <p className="font-medium">{habit.name}</p>
                <p className="text-sm text-muted-foreground">
                  Streak: <span className="font-semibold text-primary">{habit.streak} days</span>
                </p>
              </div>
              <Button
                variant={completedToday ? 'secondary' : 'default'}
                size="sm"
                onClick={() => handleCompleteHabit(habit.id)}
                disabled={completedToday}
                aria-label={`Complete habit: ${habit.name}`}
              >
                {completedToday ? (
                  <>
                    <CheckCircle2 className="mr-2 h-4 w-4" /> Done
                  </>
                ) : (
                  'Complete Today'
                )}
              </Button>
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
        <CardDescription>Cultivate your regenerative lifestyle.</CardDescription>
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
