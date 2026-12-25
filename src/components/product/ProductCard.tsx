import { cn } from '@/lib/utils';
import Image from 'next/image';
import { useToastStore } from '@/store';
import { getRatingStars, calculateDiscount } from '@/lib/utils';

export interface ProductCardProps {
  product: Product;
  showRating?: boolean;
  showActions?: boolean;
  onQuickView?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
}

export const ProductCard = ({
  product,
  showRating = true,
  showActions = true,
  onQuickView,
  onAddToCart,
}: ProductCardProps) => {
  const { addToast } = useToastStore();
  const { full, half, empty } = getRatingStars(product.rating);
  const discount = product.compareAtPrice ? calculateDiscount(product.price, product.compareAtPrice) : 0;

  return (
    <article
      className={cn(
        'card group-hover',
        'animate-in',
        'stagger-1'
      )}
    >
      {/* Image */}
      <a href={`/products/${product.slug}`} className="relative group">
        <Image
          src={product.images[0]}
          alt={product.name}
          width={400}
          height={400}
          fill
          className="object-cover rounded-standard transition-transform hover:scale-[1.02] duration-300"
        />

        {/* Badges */}
        {product.isNew && (
          <span className="absolute top-3 left-3 badge badge-primary">
            New
          </span>
        )}

        {product.isOnSale && (
          <span className="absolute top-3 right-3 badge badge-warning">
            {discount}% Off
          </span>
        )}

        {/* Quick view overlay */}
        {onQuickView && (
          <div
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-50 transition-opacity duration-300 cursor-pointer"
            onClick={() => onQuickView(product)}
          >
            <svg className="w-6 h-6 text-white/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v6z"></path>
            </svg>
          </div>
        )}

        {/* Favorite button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            // Toggle wishlist
          }}
          className="absolute top-2 right-2 p-1 rounded-full hover:bg-neutral-100 transition-colors"
          aria-label="Toggle favorite"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </a>

      {/* Product details */}
      <div className="p-3">
        <h3 className="text-sm font-medium line-clamp-2">
          <a href={`/products/${product.slug}`} className="hover:text-brand-purple transition-colors">
            {product.name}
          </a>
        </h3>

        <div className="flex items-baseline gap-1.5 mt-1">
          {/* Price */}
          <span className="text-xl font-bold text-neutral-900">
            {formatPrice(product.price)}
          </span>

          {/* Compare at price / discount */}
          {product.compareAtPrice && (
            <span className="text-neutral-500 text-xs line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}

          {product.isOnSale && (
            <span className="text-xs font-medium text-brand-purple">
              {discount}% off
            </span>
          )}
        </div>
      </div>

      {/* Rating */}
      {showRating && (
        <div className="flex items-center justify-between mt-2 text-xs">
          <div className="flex gap-0.5">
            {[...Array(full).keys()].map((_, i) => (
              <svg
                key={i}
                className="w-3 h-3 text-brand-purple fill-current"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2c-5.52 0-10 4.48-10 10s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15.89-1.01.24.13 1.06-2.16 1.06.96 2.15 2.16 1.06-.96 2.15-2.16-1.06-2.16 1.06-.96-2.15-2.16-1.06 1.06-.96-2.15L11 17.89 9.91 15.05 8.85 16.11 5.69 10.15 4.63 8.08 1.48 2.67 5.69 2.67 4.63 5.06 1.06 7.83 2.16 8.94 1.06 10.06 2.16 11 7.83 12 10.06 13.94 11 15.89 8.94 12 15.89 11 17.05 9.91 13.94 10.94 15.05 9.85 16.11 7.83 13.94 6.06 8.08 5 9.15 1.94 6.06 1.06 4.11 2.16 3.01 1.06 5.16 2.16 6.22 2.16 7.27 3.01 7.27 2.16 8.32 1.06 8.32 2.16 9.37 2.16 9.37 3.01 10.42 2.16 10.42 3.01 11.47 3.01 11.47 4.11 12 5.16 12 6.22 13.94 7.83 13.94 8.32 12 8.32 11.47 8.94 11.06 9.85 10.94 8.85 12.06 7.83 11.94 6.06 9.8 5.06 8.76 4.63 7.83 4.11 8.89 3.01 9.96 2.16 11 3.01 11.94 3.01 12.99 3.01 13 4.11 12.06 5.06 11.06 4.63 10.94 3.97 10.06 3.01 9.01 2.16 8.06 1.06 7.11 2.16 6.16 3.01 5.21 4.11 4.26 5.06 3.3 5.21 6.06 4.31 5.21 7.83 6.06 7.27 5.06 8.32 6.06 8.32 7.27 7.83 8.32 8.32 8.32 9.37 7.27 9.37 8.32 10.42 7.83 10.42 8.32 11.47 8.94 11.53 9.85 11.53 10.94 10.94 11.53 12 11.53 12.06 12.99 12.99 13 13.94 12 15.89 11 15.89z"/>
              </svg>
            ))}
            {[...Array(empty).keys()].map((_, i) => (
              <svg
                key={i}
                className="w-3 h-3 text-neutral-200 fill-current"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2c-5.52 0-10 4.48-10 10s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1-1.46-1.01.24.13 1.06-2.16 1.06.96 2.15 2.16 1.06-.96 2.15-2.16-1.06-2.16 1.06-.96-2.15-2.16-1.06 1.06-.96-2.15L11 8.11 9.91 10.05 8.85 11.11 5.69 6.05 4.63 3.08 1.48 2.67 5.69 1.94 2.67 1.06 4.11 2.16 3.01 1.06 5.16 2.16 6.22 2.16 7.27 3.01 7.27 2.16 8.32 1.06 8.32 2.16 9.37 2.16 9.37 3.01 10.42 2.16 10.42 3.01 11.47 3.01 11.47 4.11 12 5.16 12 6.22 11 7.83 11 6.06 8.89 7.83 7.9 8.89 6.06 9 6.06 7.9 5.06 8.06 4.63 7.9 4.11 6.9 3.01 5.96 2.16 4.96 1.06 4.01 2.16 3.01 1.06 3.91 3.01 5.06 4.11 5.06 5.16 6.06 5.21 6.22 7.83 6.22 7.27 7.83 7.27 7.83 8.32 8.32 8.32 8.32 9.37 8.32 10.42 8.32 10.42 8.32 11.47 8.94 11.47 9.85 11.47 10.94 11.53 10.94 11.53 12 11.53 12.06 12.99 12.99 13 13.94 12 15.89 11 15.89z"/>
              </svg>
            ))}
          </div>
          <span className="text-neutral-500">
            {product.rating.toFixed(1)} ({product.reviewCount})
          </span>
        </div>
      )}
    </article>
  );
};