"use client";

import { cn } from '@/lib/utils';
import { useAuthStore, useUIStore } from '@/store';
import { useRouter } from 'next/navigation';

export const AccountPage = () => {
  const { user, logout, updateProfile, addAddress, removeAddress, setDefaultAddress } = useAuthStore();
  const router = useRouter();
  const { toggleMobileMenu, closeMobileMenu } = useUIStore();

  if (!user) {
    return (
      <section className="min-h-screen bg-neutral-50">
        <div className="container-main flex items-center justify-center py-8">
          <h2 className="text-neutral-700">Please log in to access your account</h2>
          <button onClick={() => login('', '')} className="btn-primary mt-4">Log In</button>
        </div>
      </section>
    );
  }

  return (
    <main className="min-h-screen">
      {/* Header with mobile menu */}
      <header className="border-b border-neutral-100 bg-neutral-0 py-4">
        <div className="container-main flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <span className="text-2xl font-semibold text-neutral-900">eCom</span>
          </a>
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-standard"
            aria-label="Open menu"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </header>

      {/* Navigation tabs */}
      <section className="border-b border-neutral-100">
        <div className="container-main flex border-b border-neutral-200">
          <button
            className={cn(
              'text-neutral-600 hover:text-neutral-900 transition-colors py-2 px-3 text-sm',
              'active-text-neutral-900'
            )}
            onClick={() => router.push('/account')}
          >
            My Account
          </button>
          <button
            className={cn(
              'text-neutral-600 hover:text-neutral-900 transition-colors py-2 px-3 text-sm',
              'active-text-neutral-900'
            )}
            onClick={() => router.push('/account/orders')}
          >
            Orders
          </button>
        </div>
      </section>

      {/* Account content */}
      <section className="py-8">
        <div className="container-main">
          {/* Profile info */}
          <div className="bg-neutral-0 rounded-comfortable p-6 mb-8">
            <h2 className="text-neutral-700 text-xl mb-4">Profile</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-neutral-500 text-sm mb-2">Name</p>
                <p className="text-neutral-900 font-medium">{user.name}</p>
              </div>
              <div>
                <p className="text-neutral-500 text-sm mb-2">Email</p>
                <p className="text-neutral-900 font-medium">{user.email}</p>
              </div>
            </div>

            {/* Addresses */}
            <div>
              <h3 className="text-neutral-700 text-sm font-medium mb-4">Saved Addresses</h3>
              
              {user.addresses.length === 0 ? (
                <p className="text-neutral-500 text-sm">No saved addresses</p>
              ) : (
                <div className="space-y-3">
                  {user.addresses.map((address) => (
                    <div
                      key={address.id}
                      className={`px-3 py-2 rounded-standard ${
                        address.isDefault ? 'bg-neutral-50 text-neutral-900 font-medium' : 'text-neutral-500'
                      }`}
                    >
                      {address.type === 'shipping' ? 'Shipping' : 'Billing'}: {address.address1}, {address.city}, {address.state} {address.postalCode}
                    </div>
                  ))}
                </div>
              )}

              <button
                className="w-full btn-secondary text-sm text-neutral-600 hover:text-neutral-900 mb-3"
                aria-label="Add new address"
              >
                Add new address
              </button>
            </div>
          </div>

          {/* Order history */}
          <div className="bg-neutral-0 rounded-comfortable p-6">
            <h2 className="text-neutral-700 text-xl mb-4">Order History</h2>
            
            {/* Orders would be rendered here */}
            {user.orders.length === 0 ? (
              <p className="text-neutral-500 text-sm">No orders yet</p>
            ) : (
              <div className="space-y-4">
                {user.orders.slice(0, 5).map((order) => (
                  <div
                    key={order.id}
                    className="p-3 border rounded-standard hover:bg-neutral-50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span>{order.orderNumber}</span>
                      <span className="text-neutral-500 text-sm">{order.status}</span>
                    </div>
                    <p className="text-neutral-500 text-sm">#{order.items.length} items - {formatPrice(order.total)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};