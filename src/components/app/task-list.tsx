'use client';

import { useState } from 'react';
import type { Task } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { MoreVertical, Edit, Trash2, Calendar as CalendarIcon, Tag, Flag } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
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
import { useUser, useFirestore } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { addDocumentNonBlocking, updateDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Skeleton } from '../ui/skeleton';
import { Textarea } from '../ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Calendar } from '../ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Badge } from '../ui/badge';

interface TaskListProps {
  tasks: Task[];
  isLoading: boolean;
}

const priorityMap: Record<NonNullable<Task['priority']>, { label: string, color: string }> = {
    low: { label: 'Low', color: 'text-gray-500' },
    medium: { label: 'Medium', color: 'text-yellow-500' },
    high: { label: 'High', color: 'text-red-500' },
};

export default function TaskList({ tasks, isLoading }: TaskListProps) {
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const { user } = useUser();
  const firestore = useFirestore();

  const handleAddTask = async () => {
    if (newTaskTitle.trim() && user) {
      const tasksCollection = collection(firestore, 'users', user.uid, 'tasks');
      const newTask: Partial<Task> = {
        title: newTaskTitle,
        content: '',
        completed: false,
        createdAt: new Date(),
        priority: 'medium',
        dueDate: null,
        tags: []
      };
      addDocumentNonBlocking(tasksCollection, newTask);
      setNewTaskTitle('');
    }
  };

  const handleUpdateTask = async () => {
    if (editingTask && user) {
        const taskRef = doc(firestore, 'users', user.uid, 'tasks', editingTask.id);
        const taskToUpdate = {...editingTask};
        if (typeof taskToUpdate.tags === 'string') {
          taskToUpdate.tags = (taskToUpdate.tags as string).split(',').map(tag => tag.trim()).filter(Boolean);
        }
        updateDocumentNonBlocking(taskRef, taskToUpdate);
        setIsEditDialogOpen(false);
        setEditingTask(null);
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
    setIsEditDialogOpen(true);
  }

  const sortedTasks = [...tasks].sort((a, b) => (a.completed ? 1 : -1) - (b.completed ? 1 : -1) || (a.createdAt as any) - (b.createdAt as any));

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Task Manager</CardTitle>
        <CardDescription>Organize your regenerative to-dos.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <ScrollArea className="h-[20rem]">
          <div className="space-y-4 pr-4">
            {isLoading ? (
                Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)
            ) : sortedTasks.length > 0 ? (
              sortedTasks.map(task => (
                <div
                  key={task.id}
                  className="flex items-start gap-4 rounded-lg border p-3"
                >
                  <Checkbox
                    id={`task-${task.id}`}
                    checked={task.completed}
                    onCheckedChange={() => toggleTaskCompletion(task.id, task.completed)}
                    aria-label={`Mark task "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <label
                      htmlFor={`task-${task.id}`}
                      className={cn("font-medium leading-none", task.completed && "text-muted-foreground line-through")}
                    >
                      {task.title}
                    </label>
                    <div className="flex items-center flex-wrap gap-2 mt-2 text-xs text-muted-foreground">
                        {task.priority && (
                            <div className={cn("flex items-center gap-1", priorityMap[task.priority].color)}>
                                <Flag className="h-3 w-3" />
                                <span>{priorityMap[task.priority].label}</span>
                            </div>
                        )}
                        {task.dueDate && 'seconds' in task.dueDate && (
                             <div className="flex items-center gap-1">
                                <CalendarIcon className="h-3 w-3" />
                                <span>{format(new Date((task.dueDate as any).seconds * 1000), 'MMM d')}</span>
                            </div>
                        )}
                         {task.tags && task.tags.length > 0 && (
                            <div className="flex items-center gap-1">
                                <Tag className="h-3 w-3" />
                                <div className="flex items-center gap-1 flex-wrap">
                                {task.tags.map(tag => (
                                    <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                                ))}
                                </div>
                            </div>
                        )}
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem onSelect={() => openEditDialog(task)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit Details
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
              <p className="text-center text-sm text-muted-foreground h-full flex items-center justify-center">No tasks yet. Add one below!</p>
            )}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="p-4 border-t">
        <div className="flex w-full items-center gap-2">
            <Input
                id="new-task-title"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                className="flex-grow"
                placeholder="Add a new task..."
                onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
            />
            <Button onClick={handleAddTask} disabled={!newTaskTitle.trim()}>Add Task</Button>
        </div>
      </CardFooter>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Edit Task</DialogTitle>
            </DialogHeader>
            {editingTask && (
                <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                        <Label htmlFor="edit-task-title">Task Title</Label>
                        <Input
                            id="edit-task-title"
                            value={editingTask.title}
                            onChange={(e) => setEditingTask({...editingTask, title: e.target.value})}
                            className="col-span-3"
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="edit-task-description">Description</Label>
                        <Textarea
                            id="edit-task-description"
                            value={editingTask.content || ''}
                            onChange={(e) => setEditingTask({...editingTask, content: e.target.value})}
                            className="col-span-3"
                            placeholder="Add more details..."
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                         <div className="grid gap-2">
                            <Label>Due Date</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                <Button
                                    variant={"outline"}
                                    className={cn(
                                    "justify-start text-left font-normal",
                                    !editingTask.dueDate && "text-muted-foreground"
                                    )}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {editingTask.dueDate && 'seconds' in editingTask.dueDate ? format(new Date((editingTask.dueDate as any).seconds * 1000), "PPP") : <span>Pick a date</span>}
                                </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0">
                                <Calendar
                                    mode="single"
                                    selected={editingTask.dueDate && 'seconds' in editingTask.dueDate ? new Date((editingTask.dueDate as any).seconds * 1000) : undefined}
                                    onSelect={(date) => setEditingTask({...editingTask, dueDate: date})}
                                    initialFocus
                                />
                                </PopoverContent>
                            </Popover>
                        </div>
                        <div className="grid gap-2">
                            <Label>Priority</Label>
                            <Select 
                                value={editingTask.priority} 
                                onValueChange={(p: Task['priority']) => setEditingTask({...editingTask, priority: p})}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select priority" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="low">Low</SelectItem>
                                    <SelectItem value="medium">Medium</SelectItem>
                                    <SelectItem value="high">High</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                     <div className="grid gap-2">
                        <Label htmlFor="edit-task-tags">Tags</Label>
                        <Input
                            id="edit-task-tags"
                            value={Array.isArray(editingTask.tags) ? editingTask.tags.join(', ') : ''}
                            onChange={(e) => setEditingTask({...editingTask, tags: e.target.value.split(',').map(t => t.trim())})}
                            className="col-span-3"
                            placeholder="Add tags, separated by commas"
                        />
                    </div>
                </div>
            )}
            <DialogFooter>
                <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleUpdateTask}>Save Changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
    </Card>
  );
}
