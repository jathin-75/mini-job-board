import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Mini Job Board',
  description: 'Browse, filter, and post job listings.',
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-ink min-h-screen">{children}</body>
    </html>
  );
}
