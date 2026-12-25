import type { ReactNode } from 'react';
import { useCartStore } from './src/store';
import { useWishlistStore } from './src/store';
import { useAuthStore } from './src/store';
import { useFilterStore } from './src/store';
import { useToastStore } from './src/store';
import { useUIStore } from './src/store';

export function CommerceProvider({ children }: { children: ReactNode }) {
  // Initialize stores
  const cartStore = useCartStore();
  const wishlistStore = useWishlistStore();
  const authStore = useAuthStore();
  const filterStore = useFilterStore();
  const toastStore = useToastStore();
  const uiStore = useUIStore();

  // Initialize cart from storage
  cartStore.toggleCart();

  return (
    <div>
      {/* Store context is provided through the hooks */}
      {children}
    </div>
  );
}