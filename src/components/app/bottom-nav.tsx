'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Target, Wand2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/goals', label: 'Goals', icon: Target },
    { href: '/coach', label: 'Coach', icon: Wand2 },
]

export default function BottomNav() {
    const pathname = usePathname();

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-40 border-t bg-background/95 backdrop-blur-sm md:hidden">
            <div className="grid h-16 grid-cols-3">
                {navItems.map(({ href, label, icon: Icon }) => {
                    const isActive = pathname === href;
                    return (
                        <Link
                            key={label}
                            href={href}
                            className={cn(
                                "flex flex-col items-center justify-center gap-1 text-sm font-medium transition-colors",
                                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <Icon className="h-5 w-5" />
                            <span>{label}</span>
                        </Link>
                    )
                })}
            </div>
        </nav>
    )
}