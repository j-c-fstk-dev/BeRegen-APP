'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function SettingsPage() {
  return (
    <div className="md:col-span-12">
       <h1 className="font-headline text-3xl md:text-4xl text-foreground mb-4">Settings</h1>
        <Card>
            <CardHeader>
                <CardTitle>Application Settings</CardTitle>
                <CardDescription>Manage your account and application settings here.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Settings page is under construction.</p>
            </CardContent>
        </Card>
    </div>
  );
}
