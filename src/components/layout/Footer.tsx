import { cn } from '@/lib/utils';

export interface FooterLink {
  label: string;
  href: string;
  children?: FooterLink[];
}

export interface FooterProps {
  showNewsletter?: boolean;
}

export const Footer = ({ showNewsletter = true }: FooterProps) => {
  const links: FooterLink[] = [
    {
      label: 'Shop',
      children: [
        { label: 'New Arrivals', href: '/' },
        { label: 'Best Sellers', href: '/best-sellers' },
        { label: 'Electronics', href: '/electronics' },
        { label: 'Fashion', href: '/fashion' },
      ],
    },
    {
      label: 'Information',
      children: [
        { label: 'About Us', href: '/about' },
        { label: 'Careers', href: '/careers' },
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' },
      ],
    },
    {
      label: 'Customer Service',
      children: [
        { label: 'Contact', href: '/contact' },
        { label: 'Returns', href: '/returns' },
        { label: 'Shipping', href: '/shipping' },
        { label: 'FAQ', href: '/faq' },
      ],
    },
    {
      label: 'Extras',
      children: [
        { label: 'Gift Cards', href: '/gift-cards' },
        { label: 'Registry', href: '/registry' },
        { label: 'Blog', href: '/blog' },
      ],
    },
  ];

  return (
    <footer className="border-t border-neutral-100 bg-neutral-950 py-16">
      <div className="container-main">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand/Logo */}
          <div>
            <span className="text-2xl font-semibold text-neutral-0">eCom</span>
            <p className="text-neutral-400 text-sm mt-2">
              Premium curated selections delivered to your door.
            </p>
          </div>

          {/* Nav links */}
          {links.slice(1, 3).map((linkGroup) => (
            <div key={linkGroup.label}>
              <h4 className="text-neutral-300 text-sm font-medium mb-3">{linkGroup.label}</h4>
              <ul className="space-y-1 text-neutral-400 text-sm">
                {linkGroup.children?.map((child) => (
                  <li key={child.label}>
                    <a href={child.href} className="hover:text-neutral-200 transition-colors">
                      {child.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Customer Service */}
          {links.slice(3, 4).map((linkGroup) => (
            <div key={linkGroup.label}>
              <h4 className="text-neutral-300 text-sm font-medium mb-3">{linkGroup.label}</h4>
              <ul className="space-y-1 text-neutral-400 text-sm">
                {linkGroup.children?.map((child) => (
                  <li key={child.label}>
                    <a href={child.href} className="hover:text-neutral-200 transition-colors">
                      {child.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Extras */}
          {links.slice(4).map((linkGroup) => (
            <div key={linkGroup.label}>
              <h4 className="text-neutral-300 text-sm font-medium mb-3">{linkGroup.label}</h4>
              <ul className="space-y-1 text-neutral-400 text-sm">
                {linkGroup.children?.map((child) => (
                  <li key={child.label}>
                    <a href={child.href} className="hover:text-neutral-200 transition-colors">
                      {child.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom section */}
        <div className="pt-8 border-t border-neutral-900 flex flex-col md:flex-row justify-between items-center gap-4 text-neutral-400 text-sm">
          <p>2024 eCommerce Platform. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-neutral-200 transition-colors">
              Facebook
            </a>
            <a href="#" className="hover:text-neutral-200 transition-colors">
              Twitter
            </a>
            <a href="#" className="hover:text-neutral-200 transition-colors">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};