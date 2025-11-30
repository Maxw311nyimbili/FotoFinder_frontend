'use client';

import React from 'react';
import { Search, Clock, Settings, HelpCircle, User } from 'lucide-react';
import { usePathname } from 'next/navigation';

const navigation = [
    { name: 'Search', href: '/', icon: Search },
    { name: 'History', href: '/history', icon: Clock },
    { name: 'Settings', href: '/settings', icon: Settings },
];

const secondary = [
    { name: 'Help & Docs', href: '/help', icon: HelpCircle },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="flex h-full w-60 flex-col border-r border-slate-200 bg-slate-50">
            {/* Logo */}
            <div className="flex h-16 items-center border-b border-slate-200 px-6">
                <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600">
                        <Search className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-lg font-semibold text-slate-900">Visual Search</span>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1 px-3 py-4">
                {navigation.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                        <a
                            key={item.name}
                            href={item.href}
                            className={`
                group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors
                ${isActive
                                    ? 'bg-white text-slate-900 shadow-sm border-l-2 border-primary-600'
                                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                }
              `}
                        >
                            <Icon className={`h-5 w-5 ${isActive ? 'text-primary-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                            {item.name}
                        </a>
                    );
                })}

                {/* Divider */}
                <div className="border-t border-slate-200 my-4" />

                {secondary.map((item) => {
                    const Icon = item.icon;

                    return (
                        <a
                            key={item.name}
                            href={item.href}
                            className="group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                        >
                            <Icon className="h-5 w-5 text-slate-400 group-hover:text-slate-600" />
                            {item.name}
                        </a>
                    );
                })}
            </nav>

            {/* User */}
            <div className="border-t border-slate-200 p-4">
                <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200">
                        <User className="h-4 w-4 text-slate-600" />
                    </div>
                    <span>Account</span>
                </button>
            </div>
        </div>
    );
}
