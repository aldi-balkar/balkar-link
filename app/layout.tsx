import { ReactNode } from 'react';
import Script from 'next/script';
import PageTransition from '@/components/PageTransition';

export const metadata = {
  title: 'Balkar Link - Your Inclusive Link-in-Bio Platform',
  description: 'Create your accessible link-in-bio page with Balkar Link',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.svg',
  },
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head suppressHydrationWarning>
        <style suppressHydrationWarning>{`
          * { scroll-behavior: smooth; }
          body {
            min-height: 100vh;
            background-color: #0f172a;
            color: #f1f5f9;
            margin: 0;
            font-family: system-ui, -apple-system, sans-serif;
          }
          .gradient-text {
            background: linear-gradient(to right, #10b981, #34d399, #5eead4);
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
          }
          .float-animation { animation: float 3s ease-in-out infinite; }
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          .pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
          @keyframes pulse-glow {
            0%, 100% { box-shadow: 0 0 20px rgba(16, 185, 129, 0.3); }
            50% { box-shadow: 0 0 40px rgba(16, 185, 129, 0.6); }
          }
          .shine-effect { position: relative; overflow: hidden; }
          .page-transition { animation: fadeInUp 0.5s ease-out; }
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </head>
      <body suppressHydrationWarning>
        <Script 
          src="https://cdn.tailwindcss.com" 
          strategy="beforeInteractive"
        />
        <PageTransition>
          {children}
        </PageTransition>
      </body>
    </html>
  );
}

