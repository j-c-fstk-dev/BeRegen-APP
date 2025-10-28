'use client';

import type { Task } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { MoreVertical, Edit, Trash2, Calendar as CalendarIcon, Tag, Flag } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Badge } from '../ui/badge';
import { priorityMap } from '@/lib/priority-map';

interface TaskGridItemProps {
  task: Task;
  actions: {
    toggleTaskCompletion: (id: string, status: boolean) => void;
    openEditDialog: (task: Task) => void;
    handleDeleteTask: (id: string) => void;
  };
}

export default function TaskGridItem({ task, actions }: TaskGridItemProps) {
    const { toggleTaskCompletion, openEditDialog, handleDeleteTask } = actions;
    return (
        <Card className={cn("flex flex-col", task.completed && "bg-card/50 dark:bg-card/20")}>
            <CardHeader className="flex-row items-start justify-between gap-4 pb-2">
                 <div className="flex items-start gap-3">
                    <Checkbox
                        id={`task-grid-${task.id}`}
                        checked={task.completed}
                        onCheckedChange={() => toggleTaskCompletion(task.id, task.completed)}
                        aria-label={`Mark task "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
                        className="mt-1"
                    />
                    <div className="flex-1">
                        <label
                            htmlFor={`task-grid-${task.id}`}
                            className={cn("font-medium leading-none", task.completed && "text-muted-foreground line-through")}
                        >
                            {task.title}
                        </label>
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
            </CardHeader>
            <CardContent className="flex-grow py-2">
                {task.content && <p className="text-sm text-muted-foreground mb-3">{task.content}</p>}
                <div className="flex flex-col gap-2 text-xs text-muted-foreground">
                    {task.priority && (
                        <div className={cn("flex items-center gap-2", priorityMap[task.priority].color)}>
                            <Flag className="h-3 w-3" />
                            <span>{priorityMap[task.priority].label} Priority</span>
                        </div>
                    )}
                    {task.dueDate && 'seconds' in task.dueDate && (
                        <div className="flex items-center gap-2">
                            <CalendarIcon className="h-3 w-3" />
                            <span>{format(new Date((task.dueDate as any).seconds * 1000), 'MMM d, yyyy')}</span>
                        </div>
                    )}
                </div>
            </CardContent>
            {task.tags && task.tags.length > 0 && (
                <CardFooter className="py-3">
                     <div className="flex items-center gap-1 flex-wrap">
                        <Tag className="h-3 w-3" />
                        {task.tags.map(tag => (
                            <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                        ))}
                    </div>
                </CardFooter>
            )}
        </Card>
    )
}
