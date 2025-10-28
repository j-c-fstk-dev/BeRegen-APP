'use client';

import { useState, useMemo } from 'react';
import type { Task } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { MoreVertical, Edit, Trash2, Calendar as CalendarIcon, Tag, Flag, LayoutGrid, List } from 'lucide-react';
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
import TaskListItem from './task-list-item';
import TaskGridItem from './task-grid-item';

interface TaskListProps {
  tasks: Task[];
  isLoading: boolean;
}

export default function TaskList({ tasks, isLoading }: TaskListProps) {
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [searchQuery, setSearchQuery] = useState('');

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

  const filteredAndSortedTasks = useMemo(() => {
    const filtered = tasks.filter(task => 
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (task.tags && task.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())))
    );
    return filtered.sort((a, b) => (a.completed ? 1 : -1) - (b.completed ? 1 : -1) || (a.createdAt as any) - (b.createdAt as any));
  }, [tasks, searchQuery]);
  
  const taskActions = {
    toggleTaskCompletion,
    openEditDialog,
    handleDeleteTask,
  };


  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
                <CardTitle className="font-headline text-2xl">Task Manager</CardTitle>
                <CardDescription>Organize your regenerative to-dos.</CardDescription>
            </div>
            <div className="flex items-center gap-2">
                <Button variant={viewMode === 'list' ? 'secondary' : 'ghost'} size="icon" onClick={() => setViewMode('list')}>
                    <List className="h-4 w-4" />
                </Button>
                <Button variant={viewMode === 'grid' ? 'secondary' : 'ghost'} size="icon" onClick={() => setViewMode('grid')}>
                    <LayoutGrid className="h-4 w-4" />
                </Button>
            </div>
        </div>
        <div className="mt-4">
            <Input 
                placeholder="Search tasks or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <ScrollArea className="h-[20rem]">
           {isLoading ? (
             <div className="space-y-4 pr-4">
               {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
             </div>
           ) : filteredAndSortedTasks.length > 0 ? (
             viewMode === 'list' ? (
                <div className="space-y-4 pr-4">
                    {filteredAndSortedTasks.map(task => (
                        <TaskListItem key={task.id} task={task} actions={taskActions} />
                    ))}
                </div>
             ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pr-4">
                     {filteredAndSortedTasks.map(task => (
                        <TaskGridItem key={task.id} task={task} actions={taskActions} />
                    ))}
                </div>
             )
           ) : (
             <p className="text-center text-sm text-muted-foreground h-full flex items-center justify-center">No tasks found. Add one below!</p>
           )}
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
