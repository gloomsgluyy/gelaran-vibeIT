import type { Metadata } from 'next';
import '../styles/layers.css';
import '../styles/sections.css';
import '../styles/scenes.css';

export const metadata: Metadata = {
  title: 'Gelaran: sewa tenda, kursi, dan meja hajatan',
  description:
    'Gelaran menyewakan tenda, kursi, meja, dan sound system untuk hajatan. Hitung kebutuhan, lihat estimasi biaya, lalu pesan lewat WhatsApp.',
  generator: '8B Templates',
  openGraph: {
    type: 'website',
    title: 'Gelaran: sewa tenda, kursi, dan meja hajatan',
    description:
      'Gelaran menyewakan tenda, kursi, meja, dan sound system untuk hajatan. Hitung kebutuhan, lihat estimasi biaya, lalu pesan lewat WhatsApp.',
    images: ['https://your-domain.example/preview.png'],
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="preload"
          href="https://fonts.gstatic.com/s/golostext/v7/q5uCsoe9Lv5t7Meb31EcExN8hA.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="https://fonts.gstatic.com/s/nationalpark/v4/GftD7vJOtg4NO-gmoY4nmcqP01oVTw.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="m-text">{children}</body>
    </html>
  );
}
