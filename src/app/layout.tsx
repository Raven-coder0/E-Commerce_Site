import type { Metadata } from 'next';
import './globals.css';
import { CommerceProvider } from './src/app/provider';

export const metadata: Metadata = {
  title: 'eCommerce Store',
  description: 'Premium eCommerce store with modern design and animations',
  icons: {
    favicon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <CommerceProvider>
      <html lang="en">
        <body>{children}</body>
      </html>
    </CommerceProvider>
  );
}