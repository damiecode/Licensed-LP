
import React from 'react';
import './globals.css';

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
    <html lang="en" className="scroll-smooth">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased bg-slate-50 font-sans text-slate-900">
        {children}
      </body>
    </html>
  );
}
