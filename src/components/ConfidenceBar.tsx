'use client';

import React from 'react';

interface ConfidenceBarProps {
    confidence: number; // 0-1
    showLabel?: boolean;
}

export function ConfidenceBar({ confidence, showLabel = true }: ConfidenceBarProps) {
    const percentage = Math.round(confidence * 100);

    // Color based on confidence level
    const getColor = () => {
        if (percentage >= 90) return 'bg-green-500';
        if (percentage >= 75) return 'bg-primary-500';
        if (percentage >= 60) return 'bg-yellow-500';
        return 'bg-slate-400';
    };

    return (
        <div className="space-y-1">
            {showLabel && (
                <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-600">Confidence</span>
                    <span className="font-semibold text-slate-900">{percentage}%</span>
                </div>
            )}
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                    className={`h-full transition-all duration-300 ${getColor()}`}
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
}
