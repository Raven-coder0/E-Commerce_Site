"use client";

import { cn } from '@/lib/utils';
import Image from 'next/image';
import { useFilterStore, useProductStore } from '@/store';
import { searchProducts, filterProducts, getProductsByCategory } from '@/lib/data';
import { useSearchParams } from 'next/navigation';

export const SearchResultsPage = () => {
  const { setFilters, filters } = useFilterStore();
  const { search } = useSearchParams();

  // Get search query from URL
  const query = search?.get('q') || '';
  const searchParams = parseQueryString(search?.get('') || '');

  // Initial product list
  const [products, setProducts] = React.useState<Product[]>([]);
  const [total, setTotal] = React.useState(0);

  // Initial load - search products
  React.useEffect(() => {
    if (query) {
      const results = searchProducts(query);
      setProducts(results);
      setTotal(results.length);
    }
  }, [query]);

  // Apply filters when filters change
  React.useEffect(() => {
    if (products.length > 0 && query) {
      const filtered = filterProducts(products, {
        categories: filters.categories,
        priceRange: filters.priceRange,
        rating: filters.rating,
        tags: filters.tags,
        inStock: filters.inStock,
        onSale: filters.onSale,
        sortBy: filters.sortBy,
      });
      setProducts(filtered);
    }
  }, [filters, products, query]);

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b border-neutral-100 bg-neutral-0 py-4">
        <div className="container-main flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <span className="text-2xl font-semibold text-neutral-900">eCom</span>
          </a>
          <button className="p-2 rounded-standard hover:bg-neutral-50 transition-colors" aria-label="Toggle search">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="M21 21l-4-4l-3.5 3.5"></path>
            </svg>
          </button>
        </div>
      </header>

      {/* Page content */}
      <section className="py-8">
        <div className="container-main">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-neutral-900">
              Search Results
            </h1>
            <p className="text-neutral-500 text-sm">
              Found {total} results for“{query}”
            </p>
          </div>

          {/* Search form */}
          <form className="mb-6 max-w-md" onSubmit={(e) => {
            e.preventDefault();
            const input = e.target.querySelector('input') as HTMLInputElement;
            if (input?.value) {
              router.push(`/search?q=${encodeURIComponent(input.value)}`);
            }
          }}>
            <div className="relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 21l-4-4l-3.5 3.5"></path>
              </svg>
              <input
                type="text"
                placeholder="Search products..."
                className="pl-8 py-3 rounded-standard border border-neutral-300 focus:outline-none focus:border-brand-purple"
                value={query}
                onChange={(e) => router.push(`/search?q=${encodeURIComponent(e.target.value)}`)}
                required
              />
            </div>
          </form>

          {/* Products grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.length === 0 && query && (
              <div className="col-span-3 text-center py-12">
                <svg className="w-16 h-16 mx-auto mb-4 text-neutral-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.73h9.74a2 2 0 0 0 2-1.73L23 6H6"></path>
                </svg>
                <h3 className="text-neutral-600 text-lg mb-2">No products found</h3>
                <p className="text-neutral-500">Try a different search term or browse our categories.</p>
              </div>
            )}

            {products.map((product) => (
              <div key={product.id} className="group hover:shadow-card-hover">
                <ProductCard
                  product={product}
                  showRating
                  showActions
                />
              </div>
            ))}
          </div>

          {/* No results message */}
          {products.length === 0 && !query && (
            <div className="col-span-3 text-center py-12">
              <p className="text-neutral-500">Start shopping by entering a search term above.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};