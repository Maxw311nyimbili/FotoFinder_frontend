'use client';

import React from 'react';
import { ProductCard } from './ProductCard';
import { Loader } from './Loader';

interface Product {
    name: string;
    seller: string;
    price: string;
    category: string;
    path: string;
    similarity: number;
}

interface ResultsGridProps {
    results: Product[];
    isLoading: boolean;
    onProductClick?: (product: Product) => void;
    cartItems?: Set<string>;
}

export function ResultsGrid({ results, isLoading, onProductClick, cartItems = new Set() }: ResultsGridProps) {
    if (isLoading) {
        return <Loader />;
    }

    if (results.length === 0) {
        return null;
    }

    return (
        <div className="w-full space-y-6">
            {/* Section Header */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div>
                    <h2 className="text-xl font-semibold text-slate-900">Similar Products</h2>
                    <p className="text-sm text-slate-600 mt-1">
                        {results.length} {results.length === 1 ? 'match' : 'matches'} found
                    </p>
                </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {results.map((product, index) => (
                    <div
                        key={index}
                        className="animate-fade-in-up"
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                        <ProductCard
                            name={product.name}
                            seller={product.seller}
                            price={product.price}
                            category={product.category}
                            path={product.path}
                            similarity={product.similarity}
                            onClick={() => onProductClick?.(product)}
                            isInCart={cartItems.has(product.path)}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}
