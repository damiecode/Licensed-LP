import React from 'react';
import { Inter, Manrope } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata = {
  title: 'Licensed | Global Digital Licensing Infrastructure',
  description: 'A secure digital platform for issuing, managing, and verifying licenses across industries and jurisdictions.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${manrope.variable}`}>
      <body className="antialiased bg-slate-50 font-sans text-slate-900">
        {children}
      </body>
    </html>
  );
}
