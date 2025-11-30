'use client';

import React from 'react';
import { Search } from 'lucide-react';

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/20 bg-white/70 backdrop-blur-xl">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white">
                        <Search className="h-5 w-5" />
                    </div>
                    <span className="text-lg font-bold tracking-tight text-slate-900">Vantage</span>
                </div>

                <div className="flex items-center gap-4">
                    <button className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
                        Discover
                    </button>
                    <button className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
                        Collections
                    </button>
                </div>
            </div>
        </header>
    );
}
