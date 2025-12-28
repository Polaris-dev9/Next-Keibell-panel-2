import type {Metadata} from 'next';
import {Roboto} from 'next/font/google';
import localFont from 'next/font/local';

import './globals.css';

const roboto = Roboto({
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  subsets: ['latin'],
  variable: '--roboto',
});

const fieldWork = localFont({
  src: [
    {
      path: './fonts/Fieldwork16-GeoBold.otf',
      weight: 'bold',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--fieldwork',
});

export const metadata: Metadata = {
  title: 'Keibell',
  description: '',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${fieldWork.variable}  ${roboto.variable} font-roboto font-regular`}
    >
      <body className="h-full">{children}</body>
    </html>
  );
}
