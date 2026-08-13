import type { Metadata } from 'next';
import { Inter, Space_Grotesk, Bodoni_Moda } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' });
const bodoni = Bodoni_Moda({ subsets: ['latin'], variable: '--font-bodoni' });

export const metadata: Metadata = {
  title: 'HH Goa 2026 | Builder Identity Studio',
  description: 'Create your official Hacker House Goa 2026 Builder Identity card and frame.',
  openGraph: {
    title: 'HH Goa 2026 | Builder Identity Studio',
    description: 'Create your official Hacker House Goa 2026 Builder Identity card and frame.',
    images: ['https://hhgoa.com/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${bodoni.variable}`}>
      <body className="antialiased paper-texture min-h-screen text-[#F4EFE6] bg-[#0B3D2E]">
        {children}
      </body>
    </html>
  );
}


