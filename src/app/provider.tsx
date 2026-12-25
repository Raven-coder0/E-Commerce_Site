"use client"
import type { ReactNode } from 'react';
import { useCartStore } from '../store';
import { useWishlistStore } from '../store';
import { useAuthStore } from '../store';
import { useFilterStore } from '../store';
import { useToastStore } from '../store';
import { useUIStore } from '../store';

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