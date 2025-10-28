'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Wand2, Loader2, Sparkles, PlusCircle } from 'lucide-react';
import type { Task, Habit } from '@/types';
import { prioritizeTasksWithAI } from '@/ai/flows/prioritize-tasks-with-ai';
import { analyzeHabitPatterns } from '@/ai/flows/analyze-habit-patterns';
import { suggestRegenerativeTasks } from '@/ai/flows/suggest-regenerative-tasks';
import { useToast } from '@/hooks/use-toast';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useUser, useFirestore } from '@/firebase';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection } from 'firebase/firestore';

interface AiAssistantProps {
  tasks: Task[];
  habits: Habit[];
}

type AIResult = {
    title: string;
    content: React.ReactNode;
}

export default function AiAssistant({ tasks, habits }: AiAssistantProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AIResult | null>(null);
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();

  const handlePrioritize = async () => {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await prioritizeTasksWithAI({
        tasks: tasks.filter(t => !t.completed).map(t => t.content),
        context: 'User wants to focus on impactful actions for the planet and their well-being.',
        goals: 'Balance personal productivity with regenerative living.',
      });
      setResult({
        title: "AI Task Prioritization",
        content: (
            <div>
                <h4 className="font-semibold mb-2">Prioritized Tasks:</h4>
                <ul className="list-decimal list-inside space-y-1 mb-4">
                    {response.prioritizedTasks.map((task, index) => <li key={index}>{task}</li>)}
                </ul>
                <h4 className="font-semibold mb-2">Reasoning:</h4>
                <p className="text-sm text-muted-foreground">{response.reasoning}</p>
            </div>
        )
      });
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'AI Error', description: 'Could not prioritize tasks.' });
    }
    setIsLoading(false);
  };

  const handleAnalyze = async () => {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await analyzeHabitPatterns({
        habits: JSON.stringify(habits, null, 2),
      });
      setResult({
        title: "AI Habit Analysis",
        content: <p className="text-sm text-muted-foreground whitespace-pre-wrap">{response.insights}</p>
      });
    } catch (error) {
       console.error(error);
       toast({ variant: 'destructive', title: 'AI Error', description: 'Could not analyze habits.' });
    }
    setIsLoading(false);
  };

  const handleSuggest = async () => {
    setIsLoading(true);
    setResult(null);
    try {
        const response = await suggestRegenerativeTasks({
            habits: "User has habits in environmental, social and personal categories. They are feeling balanced.",
            mood: "Balanced",
            existingTasks: tasks.map(t => t.content),
        });

        const handleAddTask = (taskContent: string) => {
          if(!user) return;
          const tasksCollection = collection(firestore, 'users', user.uid, 'tasks');
          const newTask: Omit<Task, 'id'> = {
            content: taskContent,
            completed: false,
            createdAt: new Date(),
          };
          addDocumentNonBlocking(tasksCollection, newTask);
          toast({
            title: 'Task Added',
            description: `"${taskContent}" has been added to your list.`,
          });
        };

        setResult({
            title: "AI Regenerative Suggestions",
            content: (
                 <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">{response.reasoning}</p>
                    <div className="space-y-2">
                        {response.tasks.map((task, index) => (
                           <div key={index} className="flex items-center justify-between gap-2 p-2 rounded-md border bg-background">
                             <span className="text-sm">{task.content}</span>
                             <Button size="sm" variant="outline" onClick={() => handleAddTask(task.content)}>
                               <PlusCircle className="mr-2 h-4 w-4" />
                               Add
                             </Button>
                           </div>
                        ))}
                    </div>
                </div>
            )
        })
    } catch (error) {
        console.error(error);
        toast({ variant: 'destructive', title: 'AI Error', description: 'Could not suggest tasks.' });
    }
    setIsLoading(false);
  };


  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl flex items-center gap-2">
          <Wand2 className="h-6 w-6 text-primary"/>
          AI Companion
        </CardTitle>
        <CardDescription>Your symbiotic partner for a regenerative life.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
          <AccordionItem value="item-1">
            <AccordionTrigger>AI Actions</AccordionTrigger>
            <AccordionContent className="flex flex-col sm:flex-row gap-2 pt-2">
               <Button onClick={handlePrioritize} disabled={isLoading || tasks.length === 0} className="w-full justify-center sm:justify-start">
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} <Sparkles className="mr-2 h-4 w-4" /> Prioritize My Tasks
              </Button>
              <Button onClick={handleAnalyze} disabled={isLoading || habits.length === 0} className="w-full justify-center sm:justify-start">
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} <Sparkles className="mr-2 h-4 w-4" /> Analyze My Habits
              </Button>
               <Button onClick={handleSuggest} disabled={isLoading} className="w-full justify-center sm:justify-start">
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} <Sparkles className="mr-2 h-4 w-4" /> Suggest New Tasks
              </Button>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        
        {isLoading && (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}
        {result && (
          <Card className="bg-card/50 dark:bg-secondary/20">
            <CardHeader>
                <CardTitle className="text-lg">{result.title}</CardTitle>
            </CardHeader>
            <CardContent>
                {result.content}
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
