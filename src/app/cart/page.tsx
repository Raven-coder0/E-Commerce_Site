"use client";

import { cn } from '@/lib/utils';
import { useCartStore } from '@/store';
import { useRouter } from 'next/navigation';
import { formatPrice } from '@/lib/utils';

export const CartPage = () => {
  const { items, getSubtotal, getTotalItems, toggleCart, closeCart } = useCartStore();
  const router = useRouter();

  const subtotal = getSubtotal();
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  return (
    <main className="min-h-screen">
      {/* Header with back button */}
      <header className="border-b border-neutral-100 bg-neutral-0 py-4">
        <div className="container-main flex items-center justify-between">
          <button
            onClick={closeCart}
            className="flex items-center gap-2 px-3 py-1.5 rounded-standard hover:bg-neutral-50 transition-colors"
            aria-label="Close cart"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
            Close
          </button>
          <h2 className="text-xl font-semibold text-neutral-900">Shopping Cart</h2>
          <span className="text-neutral-600">
            {getTotalItems()} items
          </span>
        </div>
      </header>

      {/* Cart items */}
      <section className="py-6">
        <div className="container-main">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <svg className="w-16 h-16 mx-auto mb-4 text-neutral-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.73h9.74a2 2 0 0 0 2-1.73L23 6H6"></path>
              </svg>
              <h3 className="text-neutral-600 text-lg mb-2">Your cart is empty</h3>
              <p className="text-neutral-500">Start shopping to add items to your cart.</p>
              <button
                onClick={() => router.push('/')}
                className="btn-primary mt-4"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {items.map((item) => (
                <div key={item.id} className="group">
                  {/* Product image */}
                  <div className="flex-shrink-0 rounded-standard">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      width={120}
                      height={120}
                      className="object-cover rounded-standard"
                    />
                  </div>

                  {/* Product details */}
                  <div className="ml-4 flex-1 min-w-0">
                    <h3 className="text-neutral-900 line-clamp-1">
                      <a href={`/products/${item.product.slug}`} className="hover:text-brand-purple transition-colors">
                        {item.product.name}
                      </a>
                    </h3>
                    <p className="text-caption text-neutral-500 line-clamp-1">
                      {item.product.shortDescription}
                    </p>
                  </div>

                  {/* Price */}
                  <span className="text-xl font-bold text-neutral-900">
                    {formatPrice(item.product.price)}
                  </span>

                  {/* Quantity selector */}
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      onClick={() => item.updateQuantity(item.id, item.quantity - 1)}
                      className="btn-secondary btn-sm w-10 h-10 rounded-standard flex items-center justify-center"
                    >
                      -
                    </button>
                    <span className="text-neutral-600 w-10 text-align-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => item.updateQuantity(item.id, item.quantity + 1)}
                      className="btn-secondary btn-sm w-10 h-10 rounded-standard flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}

              {/* Subtotal and actions */}
              <div className="lg:col-span-1 pt-4 border-t border-neutral-100">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-neutral-600">Subtotal</span>
                  <span className="text-neutral-900 font-medium">{formatPrice(subtotal)}</span>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-neutral-600">Tax (10%)</span>
                  <span className="text-neutral-400">{formatPrice(tax)}</span>
                </div>

                <div className="flex items-center justify-between border-t pt-4">
                  <span className="text-neutral-600 font-medium">Total</span>
                  <span className="text-xl font-bold text-neutral-0">{formatPrice(total)}</span>
                </div>

                {/* Action buttons */}
                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => router.push('/checkout')}
                    className="flex-1 btn-brand"
                  >
                    Checkout
                  </button>
                  <button
                    onClick={() => cartStore.clearCart()}
                    className="flex-1 btn-secondary"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};