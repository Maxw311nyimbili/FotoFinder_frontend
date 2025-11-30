'use client';
'use client';

import { useState } from 'react';
import { AppShell } from '@/src/components/AppShell';
import { UploadZone } from '@/src/components/UploadZone';
import { ResultsGrid } from '@/src/components/ResultsGrid';
import { ResultsSummary } from '@/src/components/ResultsSummary';
import { Cpu, ScanEye, Library } from 'lucide-react';
import { ProductModal } from '@/src/components/ProductModal';
import { CheckoutModal } from '@/src/components/CheckoutModal';
import { Toast } from '@/src/components/Toast';

interface Product {
  name: string;
  seller: string;
  price: string;
  category: string;
  path: string;
  similarity: number;
}

interface SearchResponse {
  query_image: string;
  detected_category: string;
  results: Product[];
}

export default function Home() {
  const [results, setResults] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [queryImage, setQueryImage] = useState<string>('');
  const [detectedCategory, setDetectedCategory] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'cart' | 'success' } | null>(null);
  const [cartItems, setCartItems] = useState<Set<string>>(new Set());

  const handleImageSelected = async (file: File) => {
    console.log('=== Image Upload Started ===');
    console.log('File:', file.name, 'Size:', file.size, 'Type:', file.type);

    setIsLoading(true);
    setError(null);
    setQueryImage(file.name);
    setDetectedCategory('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      console.log('Sending request to: http://localhost:8000/similar');
      const response = await fetch('http://localhost:8000/similar', {
        method: 'POST',
        body: formData,
      });

      console.log('Response status:', response.status, response.statusText);

      if (response.ok) {
        const data: SearchResponse = await response.json();
        console.log('Success! Received data:', data);
        console.log('Number of results:', data.results?.length || 0);
        setResults(data.results);
        setDetectedCategory(data.detected_category);
      } else {
        const errorText = await response.text();
        console.error('Error response:', response.status, errorText);
        setError(`Failed to find similar products. Server returned: ${response.status}`);
      }
    } catch (error) {
      console.error('=== Request Failed ===');
      console.error('Error:', error);
      setError('Connection error. Make sure the backend is running on port 8000.');
    } finally {
      setIsLoading(false);
      console.log('=== Image Upload Completed ===');
    }
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setShowProductModal(true);
  };

  const handleAddToCart = () => {
    if (selectedProduct) {
      setCartItems(prev => new Set(prev).add(selectedProduct.path));
    }
    setShowProductModal(false);
    setToast({ message: 'Added to cart!', type: 'cart' });
  };

  const handleBuyNow = () => {
    setShowProductModal(false);
    setShowCheckoutModal(true);
  };

  const handleCheckoutSuccess = () => {
    setShowCheckoutModal(false);
    setToast({ message: 'Payment successful! Order confirmed.', type: 'success' });
  };

  return (
    <AppShell title="Vantage" breadcrumbs={[{ name: 'Home' }, { name: 'Discovery' }]}>
      <div className="space-y-8">
        {/* Hero Section */}
        {results.length === 0 && !isLoading && (
          <div className="relative isolate overflow-hidden">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-balance text-5xl font-bold tracking-tight text-slate-900 sm:text-7xl">
                Find it with a photo.
              </h1>
              <p className="mt-8 text-lg leading-8 text-slate-600">
                Upload any image to instantly find visually similar products from our curated collection.
                Powered by advanced AI that understands style, not just keywords.
              </p>
            </div>

            {/* Feature Grid - Minimal */}
            <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3">
              {[
                { icon: ScanEye, title: "Visual Intelligence", desc: "Search with images, not words." },
                { icon: Library, title: "Curated Catalog", desc: "Premium products from top brands." },
                { icon: Cpu, title: "Instant Match", desc: "Results in milliseconds." },
              ].map((feature, i) => (
                <div key={i} className="flex flex-col items-center rounded-2xl border border-white/20 bg-white/50 p-6 text-center shadow-sm backdrop-blur-md transition-all duration-300 hover:shadow-md">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-white">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
                  <p className="mt-2 text-sm text-slate-500">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Upload Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div />
            {results.length > 0 && (
              <button
                onClick={() => {
                  setResults([]);
                  setQueryImage('');
                  setError(null);
                  setDetectedCategory('');
                }}
                className="rounded-full bg-slate-900 px-6 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-slate-800 transition-all hover:shadow-md"
              >
                Start New Search
              </button>
            )}
          </div>
          <UploadZone onImageSelected={handleImageSelected} />
        </div>

        {/* Error Message */}
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 rounded-full bg-red-100 p-1">
                <svg className="h-4 w-4 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
        )}

        {/* Results Summary */}
        {results.length > 0 && (
          <ResultsSummary
            queryImage={queryImage}
            matchCount={results.length}
            detectedCategory={detectedCategory}
          />
        )}

        {/* Results Grid */}
        <ResultsGrid results={results} isLoading={isLoading} onProductClick={handleProductClick} cartItems={cartItems} />

        {/* Product Modal */}
        {showProductModal && selectedProduct && (
          <ProductModal
            product={selectedProduct}
            onClose={() => setShowProductModal(false)}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
          />
        )}

        {/* Checkout Modal */}
        {showCheckoutModal && selectedProduct && (
          <CheckoutModal
            product={selectedProduct}
            onClose={() => setShowCheckoutModal(false)}
            onSuccess={handleCheckoutSuccess}
          />
        )}

        {/* Toast Notification */}
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </div>
    </AppShell>
  );
}
