'use client';

import React, { useState } from 'react';
import { X, CreditCard, Lock, CheckCircle2 } from 'lucide-react';

interface Product {
    name: string;
    seller: string;
    price: string;
    category: string;
    path: string;
    similarity: number;
}

interface CheckoutModalProps {
    product: Product;
    onClose: () => void;
    onSuccess: () => void;
}

export function CheckoutModal({ product, onClose, onSuccess }: CheckoutModalProps) {
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [cardNumber, setCardNumber] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvc, setCvc] = useState('');
    const [name, setName] = useState('');

    const formatCardNumber = (value: string) => {
        const cleaned = value.replace(/\s/g, '');
        const chunks = cleaned.match(/.{1,4}/g) || [];
        return chunks.join(' ').substring(0, 19);
    };

    const formatExpiry = (value: string) => {
        const cleaned = value.replace(/\D/g, '');
        if (cleaned.length >= 2) {
            return cleaned.substring(0, 2) + '/' + cleaned.substring(2, 4);
        }
        return cleaned;
    };

    const handlePayment = async () => {
        setIsProcessing(true);

        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 2000));

        setIsProcessing(false);
        setIsSuccess(true);

        // Show success animation, then close
        setTimeout(() => {
            onSuccess();
            onClose();
        }, 1500);
    };

    const priceValue = parseFloat(product.price.replace('$', ''));

    return (
        <>
            {/* Backdrop - Full Screen Blur */}
            <div
                className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-md"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 pointer-events-none">
                <div className="pointer-events-auto relative w-full max-w-md animate-scale-in overflow-hidden rounded-2xl bg-white shadow-2xl">
                    {/* Header */}
                    <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Lock className="h-5 w-5 text-slate-600" />
                                <h2 className="text-lg font-semibold text-slate-900">Secure Checkout</h2>
                            </div>
                            <button
                                onClick={onClose}
                                className="rounded-full p-1 text-slate-400 transition-colors hover:bg-slate-200 hover:text-slate-600"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                    </div>

                    {/* Success State */}
                    {isSuccess && (
                        <div className="absolute inset-0 z-20 flex items-center justify-center bg-white">
                            <div className="text-center">
                                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                                    <CheckCircle2 className="h-10 w-10 text-green-600" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900">Payment Successful!</h3>
                                <p className="mt-2 text-sm text-slate-600">Thank you for your purchase</p>
                            </div>
                        </div>
                    )}

                    {/* Content */}
                    <div className="p-6">
                        {/* Product Summary */}
                        <div className="mb-6 flex items-center gap-4 rounded-xl bg-slate-50 p-4">
                            <img
                                src={`http://localhost:8000/dataset/${product.path}`}
                                alt={product.name}
                                className="h-16 w-16 rounded-lg object-cover"
                            />
                            <div className="flex-1">
                                <p className="font-semibold text-slate-900">{product.name}</p>
                                <p className="text-sm text-slate-600">{product.seller}</p>
                            </div>
                            <p className="text-xl font-bold text-slate-900">{product.price}</p>
                        </div>

                        {/* Payment Form */}
                        <div className="space-y-4">
                            {/* Card Number */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Card Number
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={cardNumber}
                                        onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                                        placeholder="1234 5678 9012 3456"
                                        className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-12 text-slate-900 placeholder-slate-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
                                        maxLength={19}
                                    />
                                    <CreditCard className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                                </div>
                            </div>

                            {/* Expiry & CVC */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Expiry Date
                                    </label>
                                    <input
                                        type="text"
                                        value={expiry}
                                        onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                                        placeholder="MM/YY"
                                        className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
                                        maxLength={5}
                                    />
                                </div>
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        CVC
                                    </label>
                                    <input
                                        type="text"
                                        value={cvc}
                                        onChange={(e) => setCvc(e.target.value.replace(/\D/g, '').substring(0, 3))}
                                        placeholder="123"
                                        className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
                                        maxLength={3}
                                    />
                                </div>
                            </div>

                            {/* Cardholder Name */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Cardholder Name
                                </label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="John Doe"
                                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
                                />
                            </div>
                        </div>

                        {/* Pay Button */}
                        <button
                            onClick={handlePayment}
                            disabled={isProcessing}
                            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-4 text-base font-semibold text-white shadow-lg transition-all hover:bg-slate-800 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isProcessing ? (
                                <>
                                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                                    Processing...
                                </>
                            ) : (
                                <>
                                    <Lock className="h-5 w-5" />
                                    Pay ${priceValue.toFixed(2)}
                                </>
                            )}
                        </button>

                        {/* Security Notice */}
                        <p className="mt-4 text-center text-xs text-slate-500">
                            🔒 This is a simulated checkout. No real payment will be processed.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
