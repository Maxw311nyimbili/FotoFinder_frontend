'use client';

import React, { useEffect } from 'react';
import { CheckCircle2, ShoppingCart, X } from 'lucide-react';

interface ToastProps {
    message: string;
    type: 'cart' | 'success';
    onClose: () => void;
}

export function Toast({ message, type, onClose }: ToastProps) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000);

        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className="fixed right-4 top-20 z-[100] animate-scale-in">
            <div className="flex items-center gap-3 rounded-xl border border-white/20 bg-white/90 px-4 py-3 shadow-xl backdrop-blur-xl">
                <div className={`rounded-full p-1 ${type === 'success' ? 'bg-green-100' : 'bg-amber-100'}`}>
                    {type === 'success' ? (
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                    ) : (
                        <ShoppingCart className="h-5 w-5 text-amber-600" />
                    )}
                </div>
                <p className="text-sm font-medium text-slate-900">{message}</p>
                <button
                    onClick={onClose}
                    className="ml-2 rounded-full p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
                >
                    <X className="h-4 w-4" />
                </button>
            </div>
        </div>
    );
}
