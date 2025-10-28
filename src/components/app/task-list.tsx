'use client';

import { useState } from 'react';
import type { Task } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { PlusCircle, MoreVertical, Edit, Trash2, Loader2 } from 'lucide-react';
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
import { useAuth, useFirestore, useUser } from '@/firebase';
import { collection, doc, addDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { setDocumentNonBlocking, addDocumentNonBlocking, updateDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Skeleton } from '../ui/skeleton';

interface TaskListProps {
  tasks: Task[];
  isLoading: boolean;
}

export default function TaskList({ tasks, isLoading }: TaskListProps) {
  const [taskContent, setTaskContent] = useState('');
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const { user } = useUser();
  const firestore = useFirestore();

  const handleAddTask = async () => {
    if (taskContent.trim() && user) {
      const tasksCollection = collection(firestore, 'users', user.uid, 'tasks');
      const newTask = {
        content: taskContent,
        completed: false,
        createdAt: new Date(),
      };
      addDocumentNonBlocking(tasksCollection, newTask);
      setTaskContent('');
      setIsDialogOpen(false);
    }
  };

  const handleUpdateTask = async () => {
    if (editingTask && taskContent.trim() && user) {
        const taskRef = doc(firestore, 'users', user.uid, 'tasks', editingTask.id);
        updateDocumentNonBlocking(taskRef, { content: taskContent });
        setEditingTask(null);
        setTaskContent('');
        setIsDialogOpen(false);
    }
  };

  const handleDeleteTask = (taskId: string) => {
    if(user) {
        const taskRef = doc(firestore, 'users', user.uid, 'tasks', taskId);
        deleteDocumentNonBlocking(taskRef);
    }
  };

  const toggleTaskCompletion = (taskId: string, currentStatus: boolean) => {
    if(user) {
        const taskRef = doc(firestore, 'users', user.uid, 'tasks', taskId);
        updateDocumentNonBlocking(taskRef, { completed: !currentStatus });
    }
  };
  
  const openEditDialog = (task: Task) => {
    setEditingTask(task);
    setTaskContent(task.content);
    setIsDialogOpen(true);
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline text-2xl">Task Manager</CardTitle>
          <CardDescription>Organize your regenerative to-dos.</CardDescription>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) {
            setEditingTask(null);
            setTaskContent('');
          }
        }}>
          <DialogTrigger asChild>
            <Button size="sm" onClick={() => setIsDialogOpen(true)}>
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
                  onKeyDown={(e) => e.key === 'Enter' && (editingTask ? handleUpdateTask() : handleAddTask())}
                />
              </div>
            </div>
            <DialogFooter>
                <Button onClick={editingTask ? handleUpdateTask : handleAddTask}>
                  {editingTask ? 'Save Changes' : 'Add Task'}
                </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-72">
          <div className="space-y-4 pr-4">
            {isLoading ? (
                Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)
            ) : tasks.length > 0 ? (
              tasks.map(task => (
                <div
                  key={task.id}
                  className="flex items-center gap-4 rounded-lg border p-3"
                >
                  <Checkbox
                    id={`task-${task.id}`}
                    checked={task.completed}
                    onCheckedChange={() => toggleTaskCompletion(task.id, task.completed)}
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
                        <DropdownMenuItem onSelect={() => openEditDialog(task)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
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
