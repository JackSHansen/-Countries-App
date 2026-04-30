import type { Metadata } from 'next';
import './globals.scss';

export const metadata: Metadata = {
  title: 'Countries App',
  description: 'Countries app built with Next.js, TypeScript, SCSS, and GraphQL.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="da">
      <body>{children}</body>
    </html>
  );
}