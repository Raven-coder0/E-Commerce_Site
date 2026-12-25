import { cn } from '@/lib/utils';
import Image from 'next/image';

export interface NavLink {
  href: string;
  label: string;
  active?: boolean;
}

export interface HeaderProps {
  showCart?: boolean;
  cartCount?: number;
  onMenuToggle?: () => void;
  onCartToggle?: () => void;
}

export const Header = ({ showCart = true, cartCount = 0, onMenuToggle, onCartToggle }: HeaderProps) => {
  return (
    <header className="border-b border-neutral-100 bg-neutral-0 sticky top-0 z-50">
      <div className="container-main flex items-center justify-between h-20">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <span className="text-2xl font-semibold text-neutral-900">eCom</span>
        </a>

        {/* Nav Links */}
        <nav className="hidden md:block">
          <ul className="flex gap-8">
            <li>
              <a href="/#products" className={cn(
                'text-neutral-600 hover:text-brand-purple transition-colors font-medium',
                'active:text-brand-purple'
              )}>Shop</a>
            </li>
            <li>
              <a href="/#about" className='text-neutral-600 hover:text-brand-purple transition-colors font-medium'>About</a>
            </li>
            <li>
              <a href="/#contact" className='text-neutral-600 hover:text-brand-purple transition-colors font-medium'>Contact</a>
            </li>
          </ul>
        </nav>

        {/* Actions (right side) */}
        <div className="flex items-center gap-4">
          {/* Mobile menu button */}
          <button
            onClick={onMenuToggle}
            className="md:hidden p-2 rounded-standard"
            aria-label="Open menu"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>

          {/* Cart button */}
          <button
            onClick={onCartToggle}
            className="relative flex items-center gap-2 p-2 rounded-standard hover:bg-neutral-50 transition-colors"
            aria-label="View cart"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 7l-5 5-5-5H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-1"></path>
            </svg>
            <span className="badge badge-primary absolute -top-1.5 -right-1">{cartCount}</span>
          </button>

          {/* User menu */}
          <div className="hidden md:block flex items-center gap-3">
            <a href="/account" className="text-neutral-600 hover:text-brand-purple transition-colors">
              Account
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};