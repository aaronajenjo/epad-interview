import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import './globals.css';

export const metadata: Metadata = {
  title: 'Interview Ace',
  description: 'Tu asistente IA para entrevistas técnicas.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
          <div className="container mx-auto flex justify-end items-center p-4 h-20">
            <svg version="1.1" id="Layer_1" xmlnsX="ns_extend;" xmlnsI="ns_ai;" xmlnsGraph="ns_graphs;" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 61.1 45.3" className="h-8">
              <style type="text/css">{`
                .st0{fill:#F48120;}
                .st1{fill:#DA202C;}
              `}</style>
              <g>
                <path className="st0" d="M46.3,38.9c-0.3,0.2-0.7,0.5-1.1,0.7l-0.1,0.1h0.1c7.2,2,14.4,1.9,15.7-2.6c1.8-5.8-9.7-12.1-15.1-15 c-1.2-0.6-1.7-0.2-0.9,0.6C48.3,26.6,53.1,34.3,46.3,38.9"></path>
                <path className="st1" d="M45.1,39.6c0,0-9.1,5.7-25.1,5.7c-6.2,0-11.4-1-13.7-3.1C4,39.9,2.7,36,2.7,32.5c0-3,1.3-5.6,3.9-5.6 C13.3,26.9,34.4,37.6,45.1,39.6"></path>
                <path className="st0" d="M14.8,6.5c0.3-0.2,0.7-0.5,1.1-0.7L16,5.7h-0.1C8.7,3.7,1.5,3.8,0.2,8.3c-1.8,5.8,9.7,12.1,15.1,15 c1.2,0.6,1.7,0.2,0.9-0.6C12.8,18.8,7.9,11,14.8,6.5"></path>
                <path className="st1" d="M16,5.7c0,0,9.1-5.7,25.1-5.7c6.2,0,11.4,1,13.7,3.1c2.3,2.3,3.6,6.2,3.6,9.7c0,3-1.3,5.6-3.9,5.6 C47.7,18.5,26.6,7.7,16,5.7"></path>
              </g>
            </svg>
          </div>
        </header>
        <main className="pt-20">
          {children}
        </main>
        <Toaster />
      </body>
    </html>
  );
}