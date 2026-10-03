import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://theguided.life'),
  title: 'The Guided Life | Fitness & Nutrition Coaching',
  description: 'Personal fitness, nutrition, strength and mobility coaching for real life.',
  openGraph: {
    title: 'The Guided Life | Fitness & Nutrition Coaching',
    description: 'Build strength, move with ease, and create sustainable habits with personal coaching that fits real life.',
    url: 'https://theguided.life',
    siteName: 'The Guided Life',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'The Guided Life | Fitness & Nutrition Coaching',
    description: 'Personal coaching for a stronger, more sustainable life.',
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
