'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Target } from 'lucide-react';

export default function GoalsPage() {
    return (
        <div className="md:col-span-12">
            <h1 className="font-headline text-3xl md:text-4xl text-foreground mb-4">Goals</h1>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Target />
                        Your Goals
                    </CardTitle>
                    <CardDescription>
                        Define and track your regenerative goals.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Goal setting and tracking will be implemented here.</p>
                </CardContent>
            </Card>
        </div>
    )
}