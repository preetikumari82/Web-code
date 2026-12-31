import './globals.css';

export const metadata = { title: 'Phool Ghar: Taaze Guldaste' };

export default function RootLayout({ children }) {
  return (
    <html lang="hi-Latn">
      <body>{children}</body>
    </html>
  );
}
