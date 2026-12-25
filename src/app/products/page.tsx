"use client";

import { cn } from '@/lib/utils';
import Image from 'next/image';
import { useFilterStore, useProductStore } from '@/store';
import { getProductsByCategory, searchProducts, filterProducts } from '@/lib/data';
import { useSearchParams } from 'next/navigation';

export const ProductsPage = () => {
  const { setFilters, filters } = useFilterStore();
  const { search } = useSearchParams();

  // Get search query from URL
  const query = search?.get('q') || '';
  const searchParams = parseQueryString(search?.get('') || '');

  // Initial product list
  const [products, setProducts] = React.useState<Product[]>([]);
  const [total, setTotal] = React.useState(0);

  // Initial load - get all products or filter by category
  React.useEffect(() => {
    const category = searchParams.category;
    if (category) {
      setProducts(getProductsByCategory(category));
      setTotal(getProductsByCategory(category).length);
    } else if (query) {
      const results = searchProducts(query);
      setProducts(results);
      setTotal(results.length);
    } else {
      setProducts(products); // Would need products imported
      setTotal(products.length);
    }
  }, [query, searchParams.category]);

  // Apply filters when filters change
  React.useEffect(() => {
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
  }, [filters, products]);

  return (
    <main className="min-h-screen">
      {/* Breadcrumbs */}
      <nav aria-label="breadcrumb" className="mb-6">
        <ol className="flex items-center gap-2 text-sm text-neutral-500">
          <li>
            <a href="/" className="hover:text-neutral-900 transition-colors">Home</a>
          </li>
          {query ? (
            <li>
              <span className="text-neutral-400">Search</span>
            </li>
          ) : category ? (
            <li>
              <span className="text-neutral-400">Category</span>
            </li>
          ) : null}
        </ol>
      </nav>

      {/* Search and Filters */}
      <section className="section mb-8">
        <div className="container-main">
          {/* Search */}
          <div className="mb-6">
            <h2 className="text-neutral-700 text-sm font-medium mb-3">
              {query ? `Search Results for "${query}"` : 'Shop'}
            </h2>
            <form className="flex gap-2" onSubmit={(e) => {
              e.preventDefault();
              const input = e.target.querySelector('input') as HTMLInputElement;
              if (input?.value) {
                // Navigate to search results
                window.location.href = `/search?q=${encodeURIComponent(input.value)}`;
              }
            }}>
              <input
                type="text"
                placeholder="Search for products..."
                className="input-field flex-1 rounded-standard rounded-l-none"
                value={query}
                onChange={(e) => {
                  // Real-time search
                }}
              />
              <button type="submit" className="btn-brand rounded-r-none">
                Search
              </button>
            </form>
          </div>

          {/* Filters sidebar */}
          <div className="hidden md:block w-64">
            <div className="space-y-4">
              <h3 className="text-neutral-700 text-sm font-medium mb-3">Categories</h3>
              {/* Category filters would go here */}
              
              <h3 className="text-neutral-700 text-sm font-medium mb-3">Price Range</h3>
              <p className="text-xs text-neutral-500">${filters.priceRange[0]} - ${filters.priceRange[1]}</p>
              {/* Price slider would go here */}
              
              <h3 className="text-neutral-700 text-sm font-medium mb-3">Price Range</h3>
              <p className="text-xs text-neutral-500">${filters.priceRange[0]} - ${filters.priceRange[1]}</p>
              
              <h3 className="text-neutral-700 text-sm font-medium mb-3">Min Rating</h3>
              <p className="text-xs text-neutral-500">{filters.rating}+ stars</p>
              
              <h3 className="text-neutral-700 text-sm font-medium mb-3">In Stock</h3>
              {/* Switch would go here */}
            </div>
          </div>

          {/* Products grid */}
          <div className="ml-64 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* Products will be rendered here */}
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
        </div>
      </section>

      {/* Pagination */}
      <section className="border-t border-neutral-100 py-8">
        <div className="container-main">
          <nav aria-label="Product pagination">
            <ul className="flex items-center justify-between text-sm text-neutral-500">
              <li>
                <a href="#" className="hover:text-brand-purple transition-colors">Previous</a>
              </li>
              <li>
                <span>1</span>
              </li>
              <li>
                <a href="#" className="border-brand-purple text-brand-purple">2</a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-purple transition-colors">Next</a>
              </li>
            </ul>
          </nav>
        </div>
      </section>
    </main>
  );
};