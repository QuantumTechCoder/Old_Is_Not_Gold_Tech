import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Chaos Gallery — Old Is Not Gold Tech',
  description: 'Pick a pre-AI tech fail simulation and experience the chaos.',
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
