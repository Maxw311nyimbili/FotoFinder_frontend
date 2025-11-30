'use client';

import React from 'react';
import { Clock, Image as ImageIcon, Tag } from 'lucide-react';

interface ResultsSummaryProps {
    queryImage: string;
    matchCount: number;
    processingTime?: number;
    detectedCategory?: string;
}

export function ResultsSummary({ queryImage, matchCount, processingTime, detectedCategory }: ResultsSummaryProps) {
    return (
        <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h3 className="text-base font-semibold text-slate-900 mb-4">Search Results</h3>

            <div className="grid grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-slate-100 p-2">
                        <ImageIcon className="h-5 w-5 text-slate-600" />
                    </div>
                    <div>
                        <p className="text-xs text-slate-500">Query Image</p>
                        <p className="text-sm font-medium text-slate-900 truncate">{queryImage}</p>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-primary-50 p-2">
                        <ImageIcon className="h-5 w-5 text-primary-600" />
                    </div>
                    <div>
                        <p className="text-xs text-slate-500">Matches Found</p>
                        <p className="text-sm font-semibold text-slate-900">{matchCount} products</p>
                    </div>
                </div>

                {detectedCategory && (
                    <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-blue-50 p-2">
                            <Tag className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                            <p className="text-xs text-slate-500">Detected Category</p>
                            <p className="text-sm font-medium text-slate-900 capitalize">{detectedCategory}</p>
                        </div>
                    </div>
                )}

                {processingTime && (
                    <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-slate-100 p-2">
                            <Clock className="h-5 w-5 text-slate-600" />
                        </div>
                        <div>
                            <p className="text-xs text-slate-500">Processing Time</p>
                            <p className="text-sm font-medium text-slate-900">{processingTime.toFixed(2)}s</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
