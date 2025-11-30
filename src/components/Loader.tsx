'use client';

import React from 'react';

export function Loader() {
    return (
        <div className="flex flex-col items-center justify-center py-12 space-y-4">
            {/* Spinner */}
            <div className="relative w-16 h-16">
                <div className="absolute inset-0 border-4 border-blue-100 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-transparent border-t-blue-600 rounded-full animate-spin"></div>
            </div>

            {/* Loading Text */}
            <div className="text-center space-y-2">
                <p className="text-lg font-medium text-gray-700">Finding similar products...</p>
                <p className="text-sm text-gray-500">Analyzing your image with AI</p>
            </div>

            {/* Animated Dots */}
            <div className="flex gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
        </div>
    );
}
