'use client';

import React from 'react';
import { X, ShoppingCart, CreditCard, Store, Tag } from 'lucide-react';

interface Product {
    name: string;
    seller: string;
    price: string;
    category: string;
    path: string;
    similarity: number;
}

interface ProductModalProps {
    product: Product;
    onClose: () => void;
    onAddToCart: () => void;
    onBuyNow: () => void;
}

export function ProductModal({ product, onClose, onAddToCart, onBuyNow }: ProductModalProps) {
    return (
        <>
            {/* Backdrop - Full Screen Blur */}
            <div
                className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
                <div className="pointer-events-auto relative w-full max-w-4xl animate-scale-in overflow-hidden rounded-2xl bg-white shadow-2xl">
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        {/* Left: Image */}
                        <div className="relative aspect-square bg-slate-100">
                            <img
                                src={`http://localhost:8000/dataset/${product.path}`}
                                alt={product.name}
                                className="h-full w-full object-cover"
                            />
                            <button
                                onClick={onClose}
                                className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-slate-600 shadow-lg backdrop-blur-md transition-colors hover:bg-white hover:text-slate-900"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        {/* Right: Details */}
                        <div className="flex flex-col p-8">
                            {/* Category Badge */}
                            <div className="mb-4 flex items-center gap-2">
                                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium uppercase tracking-wider text-slate-600">
                                    {product.category}
                                </span>
                                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                                    {Math.round(product.similarity * 100)}% Match
                                </span>
                            </div>

                            {/* Product Name */}
                            <h2 className="mb-2 text-2xl font-bold text-slate-900">{product.name}</h2>

                            {/* Seller */}
                            <div className="mb-6 flex items-center gap-2 text-slate-600">
                                <Store className="h-4 w-4" />
                                <span className="text-sm">Sold by {product.seller}</span>
                            </div>

                            {/* Price */}
                            <div className="mb-8 flex items-baseline gap-2">
                                <Tag className="h-5 w-5 text-slate-400" />
                                <span className="text-4xl font-bold text-slate-900">{product.price}</span>
                            </div>

                            {/* Divider */}
                            <div className="mb-8 border-t border-slate-200" />

                            {/* Product Details */}
                            <div className="mb-8 space-y-3">
                                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                                    Product Details
                                </h3>
                                <div className="space-y-2 text-sm text-slate-600">
                                    <p>• Premium quality materials</p>
                                    <p>• Available for immediate shipping</p>
                                    <p>• 30-day return policy</p>
                                    <p>• Secure checkout with Stripe</p>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="mt-auto space-y-3">
                                <button
                                    onClick={onBuyNow}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-4 text-base font-semibold text-white shadow-lg transition-all hover:bg-slate-800 hover:shadow-xl"
                                >
                                    <CreditCard className="h-5 w-5" />
                                    Buy Now
                                </button>
                                <button
                                    onClick={onAddToCart}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-slate-200 bg-white px-6 py-4 text-base font-semibold text-slate-900 transition-all hover:border-slate-300 hover:bg-slate-50"
                                >
                                    <ShoppingCart className="h-5 w-5" />
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
