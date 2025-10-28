'use client';

import { useUser } from '@/firebase';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();

  return (
    <div className="md:col-span-12">
      <h1 className="font-headline text-3xl md:text-4xl text-foreground mb-4">Profile</h1>
      <Card>
        <CardHeader>
          <CardTitle>Your Information</CardTitle>
          <CardDescription>This is your personal profile page.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isUserLoading ? (
            <div className="flex items-center space-x-4">
              <Skeleton className="h-20 w-20 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
              </div>
            </div>
          ) : user ? (
            <div className="flex items-center space-x-4">
              <Avatar className="h-20 w-20">
                {user.photoURL && <AvatarImage src={user.photoURL} alt="User Avatar" />}
                <AvatarFallback className="text-3xl">
                  {user.isAnonymous ? 'A' : user.displayName?.charAt(0) || user.email?.charAt(0)?.toUpperCase() || 'U'}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-lg font-semibold">{user.isAnonymous ? 'Anonymous User' : user.displayName || 'No display name'}</p>
                <p className="text-muted-foreground">{user.email || 'No email provided'}</p>
                 <p className="text-sm text-muted-foreground pt-2">User ID: {user.uid}</p>
              </div>
            </div>
          ) : (
            <p>Please log in to view your profile.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
