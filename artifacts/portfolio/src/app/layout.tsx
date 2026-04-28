import type { Metadata } from 'next';
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import { Navbar } from '@/components/Navbar';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Atakan — Web Developer & AI Engineer',
  description:
    'Personal portfolio of Atakan, a web programmer specializing in AI training and agentic frameworks.',
  openGraph: {
    title: 'Atakan — Web Developer & AI Engineer',
    description:
      'Personal portfolio of Atakan, a web programmer specializing in AI training and agentic frameworks.',
    url: 'https://atakan.dev',
    siteName: 'atakan.dev',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-background text-primary min-h-screen">
        <div className="noise-overlay" />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
