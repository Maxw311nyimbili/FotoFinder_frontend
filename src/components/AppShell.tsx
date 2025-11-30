'use client';
'use client';

import React from 'react';
import { Header } from './Header';

interface AppShellProps {
    children: React.ReactNode;
    title?: string;
    breadcrumbs?: { name: string; href?: string }[];
}

export function AppShell({ children, title, breadcrumbs }: AppShellProps) {
    return (
        <div className="min-h-screen bg-slate-50/50">
            <Header />
            <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="animate-fade-in-up">
                    {children}
                </div>
            </main>
        </div>
    );
}
