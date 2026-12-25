import { cn } from '@/lib/utils';
import Image from 'next/image';
import { getProductBySlug, searchProducts, filterProducts } from '@/lib/data';
import { useFilterStore } from '@/store';
import { ProductCard } from '@/components/product/ProductCard';

export interface ProductGridProps {
  products: Product[];
  column?: '1' | '2' | '3' | '4';
  showFilters?: boolean;
  showSort?: boolean;
}

export const ProductGrid = ({
  products,
  column = '3',
  showFilters = true,
  showSort = true,
}: ProductGridProps) => {
  const { setFilters, filters } = useFilterStore();

  const columns = { '1': 1, '2': 2, '3': 3, '4': 4 }[column];
  const mobileFirst = columns > 1 ? 'md:grid-cols-2' : 'grid-cols-1';

  return (
    <section className="section">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-{columns} gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="group hover:shadow-card-hover transition-all duration-300"
          >
            <ProductCard
              product={product}
              showRating
              showActions
              onQuickView={() => {}}
              onAddToCart={() => {}}
            />
          </div>
        ))}
      </div>

      {/* Filters and sort */}
      {showFilters || showSort && (
        <div className="mt-8 pt-8 border-t border-neutral-100">
          {showFilters && (
            <div className="mb-6">
              <h3 className="text-neutral-700 text-sm font-medium mb-3">Filter</h3>
              {/* Filter controls would go here */}
            </div>
          )}

          {showSort && (
            <div className="flex gap-2">
              <button
                className={cn(
                  'px-3 py-1.5 rounded-standard border border-neutral-300 text-neutral-600 hover:border-brand-purple hover:text-brand-purple transition-colors',
                  filters.sortBy === 'price_asc' && 'border-brand-purple text-brand-purple'
                )}
                onClick={() => setFilters({ sortBy: 'price_asc' })}
              >
                Price: Low to High
              </button>
              <button
                className={cn(
                  'px-3 py-1.5 rounded-standard border border-neutral-300 text-neutral-600 hover:border-brand-purple hover:text-brand-purple transition-colors',
                  filters.sortBy === 'price_desc' && 'border-brand-purple text-brand-purple'
                )}
                onClick={() => setFilters({ sortBy: 'price_desc' })}
              >
                Price: High to Low
              </button>
              <button
                className={cn(
                  'px-3 py-1.5 rounded-standard border border-neutral-300 text-neutral-600 hover:border-brand-purple hover:text-brand-purple transition-colors',
                  filters.sortBy === 'newest' && 'border-brand-purple text-brand-purple'
                )}
                onClick={() => setFilters({ sortBy: 'newest' })}
              >
                Newest
              </button>
              <button
                className={cn(
                  'px-3 py-1.5 rounded-standard border border-neutral-300 text-neutral-600 hover:border-brand-purple hover:text-brand-purple transition-colors',
                  filters.sortBy === 'rating' && 'border-brand-purple text-brand-purple'
                )}
                onClick={() => setFilters({ sortBy: 'rating' })}
              >
                Rating
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};