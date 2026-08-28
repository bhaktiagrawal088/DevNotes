import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ThemeProvider } from '@/components/providers/ThemeProvider';

export const metadata: Metadata = {
  title: 'DevNotes | Developer Technical Notes & Interview Prep',
  description: 'Full-Stack Developer learning platform containing comprehensive notes, visual architecture diagrams, and interview preparation questions on React, Next.js, Docker, Redis, System Design, and DevOps.',
  keywords: ['React', 'Next.js', 'Docker', 'Redis', 'System Design', 'JavaScript', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'SQL', 'AWS', 'DevOps', 'DSA', 'Interview Questions'],
  authors: [{ name: 'Bhakti Agrawal' }],
  openGraph: {
    title: 'DevNotes - Technical Notes & Interview Preparation',
    description: 'Learn. Build. Understand. Premium notes and architecture diagrams for full-stack software engineers.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('devnotes-theme');
                  var prefDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (saved === 'light' || (!saved && !prefDark)) {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.classList.add('light');
                  } else {
                    document.documentElement.classList.add('dark');
                    document.documentElement.classList.remove('light');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="bg-slate-50 text-slate-900 dark:bg-[#0B0F17] dark:text-gray-100 min-h-screen flex flex-col antialiased selection:bg-blue-600 selection:text-white transition-colors duration-200">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
