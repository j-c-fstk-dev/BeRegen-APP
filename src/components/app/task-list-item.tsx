'use client';

import type { Task } from '@/types';
import { Button } from '@/components/ui/button';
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


interface TaskListItemProps {
  task: Task;
  actions: {
    toggleTaskCompletion: (id: string, status: boolean) => void;
    openEditDialog: (task: Task) => void;
    handleDeleteTask: (id: string) => void;
  };
}

export default function TaskListItem({ task, actions }: TaskListItemProps) {
    const { toggleTaskCompletion, openEditDialog, handleDeleteTask } = actions;
    return (
        <div
            key={task.id}
            className="flex items-start gap-4 rounded-lg border p-3"
        >
            <Checkbox
            id={`task-list-${task.id}`}
            checked={task.completed}
            onCheckedChange={() => toggleTaskCompletion(task.id, task.completed)}
            aria-label={`Mark task "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
            className="mt-1"
            />
            <div className="flex-1">
            <label
                htmlFor={`task-list-${task.id}`}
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
    )
}
