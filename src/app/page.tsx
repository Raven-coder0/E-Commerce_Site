"use client";

import { cn } from '@/lib/utils';
import Image from 'next/image';
import { getFeaturedProducts, getNewProducts, getOnSaleProducts } from '@/lib/data';
import { useToastStore } from '@/store';
import { ProductGrid } from '@/components/product/ProductGrid';

export default function HomePage() {
  const { addToast } = useToastStore();
  const featured = getFeaturedProducts(8);
  const newArrivals = getNewProducts(6);
  const onSale = getOnSaleProducts(6);

  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-neutral-0 min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Decorative gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-50 via-neutral-100 to-neutral-50 opacity-30" />

        {/* Hero content */}
        <div className="container-main text-center relative z-10 max-w-4xl px-4">
          <h1 className="heading-hero mb-6 animate-in stagger-1">
            Discover Quality Products<br />
            <span className="text-neutral-400 text-lg">Curated for You</span>
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto stagger-2">
            <button className="btn-primary">
              Shop New Arrivals
            </button>
            <button className="btn-brand">
              Explore Collections
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 sm:py-24">
        <div className="container-main">
          <h2 className="heading-section text-center mb-8 animate-in stagger-1">
            Featured Selections
          </h2>
          <ProductGrid products={featured} column="3" showFilters={false} showSort={false} />
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 sm:py-24 bg-neutral-50">
        <div className="container-main">
          <h2 className="heading-section text-center mb-8 animate-in stagger-1">
            New Arrivals
          </h2>
          <ProductGrid products={newArrivals} column="2" showFilters={false} showSort={false} />
        </div>
      </section>

      {/* On Sale */}
      <section className="py-16 sm:py-24">
        <div className="container-main">
          <h2 className="heading-section text-center mb-8 animate-in stagger-1">
            On Sale
          </h2>
          <ProductGrid products={onSale} column="3" showFilters={false} showSort={false} />
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 sm:py-24 bg-neutral-950 text-center">
        <div className="container-main">
          <div className="max-w-2xl mx-auto bg-neutral-0 p-8 rounded-comfortable animate-in stagger-1">
            <h3 className="text-section-heading text-2xl mb-4">Join Our Newsletter</h3>
            <p className="text-body text-neutral-500 mb-6">
              Get 10% off your first order and stay updated on new arrivals.
            </p>
            <form className="flex gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="input-field flex-1 rounded-standard"
                required
              />
              <button type="submit" className="btn-brand">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};