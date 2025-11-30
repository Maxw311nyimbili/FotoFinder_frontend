'use client';

import React from 'react';
import Image from 'next/image';
import { ShoppingCart, CheckCircle } from 'lucide-react';

interface ProductCardProps {
    name: string;
    seller: string;
    price: string;
    category: string;
    path: string;
    similarity: number;
    onClick?: () => void;
    isInCart?: boolean;
}

export function ProductCard({ name, seller, price, category, path, similarity, onClick, isInCart }: ProductCardProps) {
    return (
        <div
            onClick={onClick}
            className="group relative cursor-pointer overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
            {/* Image Container */}
            <div className="aspect-[4/5] overflow-hidden bg-slate-100">
                <img
                    src={`http://localhost:8000/dataset/${path}`}
                    alt={name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Cart Badge */}
                {isInCart && (
                    <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-green-600 px-3 py-1.5 shadow-lg animate-scale-in">
                        <CheckCircle className="h-4 w-4 text-white" />
                        <span className="text-xs font-semibold text-white">In Cart</span>
                    </div>
                )}

                {/* Match Score Badge - appears on hover */}
                <div className="absolute left-3 top-3 rounded-full bg-slate-900/90 px-3 py-1 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <span className="text-xs font-bold text-white">
                        {Math.round(similarity * 100)}% Match
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-4">
                <div className="mb-2 flex items-start justify-between gap-2">
                    <h3 className="line-clamp-2 text-base font-semibold text-slate-900 transition-colors group-hover:text-primary-600">
                        {name}
                    </h3>
                </div>
                <p className="mb-3 text-sm text-slate-600">{seller}</p>
                <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-slate-900">{price}</span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                        {category}
                    </span>
                </div>
            </div>
        </div>
    );
}
