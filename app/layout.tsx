import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "Eng. Emad'adin Al-Ynaey — Founder & Architect of ASAAS | AI & Systems Architect",
  description: 'Transforming complex ideas into intelligent, decisive architectures. Enterprise ERPs, Autonomous Multi-Agents & High-Concurrency Cloud Systems.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=IBM+Plex+Sans+Arabic:wght@400;600;700&family=JetBrains+Mono:wght@400;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body id="top">{children}</body>
    </html>
  );
}
