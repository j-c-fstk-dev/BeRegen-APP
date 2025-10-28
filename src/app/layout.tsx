import type { Metadata } from 'next';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';
import BottomNav from '@/components/app/bottom-nav';
import AppHeader from '@/components/app/header';
import { FirebaseClientProvider } from '@/firebase';
import { ThemeProvider } from '@/components/app/theme-provider';

export const metadata: Metadata = {
  title: 'BeRegen: Regenerate your life, regenerate the planet.',
  description: 'The core operational hub of the BeRegen ecosystem, a task and habit manager for regenerative actions powered by empathetic AI.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Belleza&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
          <FirebaseClientProvider>
            <div className="flex min-h-screen w-full flex-col bg-background">
              <AppHeader />
              <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 pb-24">
                <div className="mx-auto grid w-full max-w-7xl gap-4 md:grid-cols-12">
                  {children}
                </div>
              </main>
              <BottomNav />
            </div>
            <Toaster />
          </FirebaseClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
