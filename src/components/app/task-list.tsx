'use client';

import { useState } from 'react';
import type { Task } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { PlusCircle, MoreVertical, Edit, Trash2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ScrollArea } from '../ui/scroll-area';

interface TaskListProps {
  tasks: Task[];
  onTasksChange: (tasks: Task[]) => void;
}

export default function TaskList({ tasks, onTasksChange }: TaskListProps) {
  const [taskContent, setTaskContent] = useState('');
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleAddTask = () => {
    if (taskContent.trim()) {
      const newTask: Task = {
        id: `task-${Date.now()}`,
        content: taskContent,
        completed: false,
      };
      onTasksChange([newTask, ...tasks]);
      setTaskContent('');
    }
  };

  const handleUpdateTask = () => {
    if (editingTask && taskContent.trim()) {
      onTasksChange(
        tasks.map(t => (t.id === editingTask.id ? { ...t, content: taskContent } : t))
      );
      setEditingTask(null);
      setTaskContent('');
    }
  };

  const handleDeleteTask = (taskId: string) => {
    onTasksChange(tasks.filter(t => t.id !== taskId));
  };

  const toggleTaskCompletion = (taskId: string) => {
    onTasksChange(
      tasks.map(t => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline text-2xl">Task Manager</CardTitle>
          <CardDescription>Organize your regenerative to-dos.</CardDescription>
        </div>
        <Dialog onOpenChange={(open) => !open && setEditingTask(null)}>
          <DialogTrigger asChild>
            <Button size="sm" onClick={() => setTaskContent('')}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Task
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingTask ? 'Edit Task' : 'Add a new task'}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="task-content" className="text-right">
                  Task
                </Label>
                <Input
                  id="task-content"
                  value={taskContent}
                  onChange={(e) => setTaskContent(e.target.value)}
                  className="col-span-3"
                  placeholder="e.g., Start a compost bin"
                />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button onClick={editingTask ? handleUpdateTask : handleAddTask}>
                  {editingTask ? 'Save Changes' : 'Add Task'}
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-72">
          <div className="space-y-4 pr-4">
            {tasks.length > 0 ? (
              tasks.map(task => (
                <div
                  key={task.id}
                  className="flex items-center gap-4 rounded-lg border p-3"
                >
                  <Checkbox
                    id={`task-${task.id}`}
                    checked={task.completed}
                    onCheckedChange={() => toggleTaskCompletion(task.id)}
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
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DialogTrigger asChild>
                        <DropdownMenuItem onSelect={() => {
                          setEditingTask(task);
                          setTaskContent(task.content);
                        }}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                      </DialogTrigger>
                      <DropdownMenuItem onClick={() => handleDeleteTask(task.id)} className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ))
            ) : (
              <p className="text-center text-sm text-muted-foreground">No tasks yet. Add one to get started!</p>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
