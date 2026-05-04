import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Providers } from '../components/Providers';
import './globals.css';

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
});

export const metadata: Metadata = {
  title: 'Character Manager',
  description: 'Browse and filter characters',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable}`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
