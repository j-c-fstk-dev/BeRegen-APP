import type { Task } from '@/types';

export const priorityMap: Record<NonNullable<Task['priority']>, { label: string, color: string }> = {
    low: { label: 'Low', color: 'text-gray-500' },
    medium: { label: 'Medium', color: 'text-yellow-500' },
    high: { label: 'High', color: 'text-red-500' },
};
