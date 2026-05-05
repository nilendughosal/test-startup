import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Company App',
  description: 'Welcome to our app'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
