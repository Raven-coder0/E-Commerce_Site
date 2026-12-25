import { cn } from '@/lib/utils';
import { useCartStore, useAuthStore, useUIStore } from '@/store';
import { useRouter, useTransition } from 'next/navigation';
import { formatPrice } from '@/lib/utils';

export const CheckoutPage = () => {
  const { items, getSubtotal, getTotalItems } = useCartStore();
  const { user, login, addAddress, addPaymentMethod } = useAuthStore();
  const { toggleSearch, closeSearch } = useUIStore();
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);

  const subtotal = getSubtotal();
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  if (!user) {
    return (
      <section className="min-h-screen bg-neutral-50">
        <div className="container-main flex items-center justify-center py-8">
          <h2 className="text-neutral-700">Please log in to checkout</h2>
          <button
            onClick={() => login('', '')}
            className="btn-primary mt-4"
          >
            Log In
          </button>
        </div>
      </section>
    );
  }

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b border-neutral-100 bg-neutral-0 py-4">
        <div className="container-main flex items-center justify-between">
          <button
            onClick={closeSearch}
            className="flex items-center gap-2 px-3 py-1.5 rounded-standard hover:bg-neutral-50 transition-colors"
            aria-label="Close search"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
            Close
          </button>
          <h2 className="text-xl font-semibold text-neutral-900">Checkout</h2>
        </div>
      </header>

      {/* Order summary */}
      <section className="py-6">
        <div className="container-main">
          <div className="bg-neutral-0 rounded-comfortable p-6 mb-6">
            <h3 className="text-neutral-700 text-sm font-medium mb-4">Order Summary</h3>
            
            <div className="grid grid-cols-1 gap-3 mb-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-center justify-between text-sm">
                  <span>{item.product.name}</span>
                  <span>{formatPrice(item.product.price)}</span>
                </div>
              ))}
            </div>

            <div className="flex items-baseline justify-between mb-4">
              <span>Subtotal</span>
              <span>{formatPrice(getSubtotal())}</span>
            </div>
            <div className="flex items-baseline justify-between mb-4">
              <span>Tax (10%)</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div className="flex items-baseline justify-between border-t pt-4">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>

          {/* Form sections */}
          <div className="grid grid-cols-1 gap-6">
            {/* Shipping Address */}
            <div>
              <h3 className="text-neutral-700 text-sm font-medium mb-4">Shipping Address</h3>
              
              {user.addresses.length === 0 ? (
                <div className="p-4 bg-neutral-100 rounded-standard mb-4">
                  <p className="text-neutral-500 text-sm">No saved addresses. Add one below.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {user.addresses.map((address) => (
                    <div
                      key={address.id}
                      className={`px-3 py-2 rounded-standard ${
                        address.isDefault ? 'bg-neutral-50 text-neutral-900' : 'text-neutral-500'
                      }`}
                    >
                      {address.address1}, {address.city}, {address.state} {address.postalCode}
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={() => toggleSearch()}
                className="w-full btn-secondary text-sm text-neutral-600 hover:text-neutral-900 mb-3"
                aria-label="Add new address"
              >
                Add new address
              </button>
            </div>

            {/* Payment Method */}
            <div>
              <h3 className="text-neutral-700 text-sm font-medium mb-4">Payment Method</h3>
              
              {user.paymentMethods.length === 0 ? (
                <div className="p-4 bg-neutral-100 rounded-standard mb-4">
                  <p className="text-neutral-500 text-sm">No payment methods saved. Add one below.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {user.paymentMethods.map((method) => (
                    <div
                      key={method.id}
                      className={`px-3 py-2 rounded-standard ${
                        method.isDefault ? 'bg-neutral-50 text-neutral-900 font-medium' : 'text-neutral-500'
                      }`}
                    >
                      {method.brand?.toUpperCase() || 'Card'} **** {method.last4}
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={() => toggleSearch()}
                className="w-full btn-secondary text-sm text-neutral-600 hover:text-neutral-900 mb-3"
                aria-label="Add new payment method"
              >
                Add payment method
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Place order button */}
      <section className="py-8 border-t border-neutral-100">
        <div className="container-main">
          <button
            onClick={() => setIsLoading(true)}
            disabled={isLoading}
            className="w-full btn-primary py-4 font-medium text-lg"
            disabled={isLoading}
          >
            {isLoading ? 'Processing...' : 'Place Order'}
          </button>
        </div>
      </section>
    </main>
  );
};