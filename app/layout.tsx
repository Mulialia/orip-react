import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AppStateProvider } from '@/components/providers/AppStateProvider';
import { AppShell } from '@/components/layout/AppShell';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'The Independents — Together for a Stronger, Fairer Kenya',
  description:
    'Digital headquarters for independent leaders and citizens across Kenya. Explore the Independents Charter, ORIP register, i-Government civic spaces, and candidate lifecycle tools.',
  openGraph: {
    title: 'The Independents — Together for a Stronger, Fairer Kenya',
    description:
      'Empowering citizens, supporting independent leaders, and building a more accountable democracy across all 47 counties.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Independents — Together for a Stronger, Fairer Kenya',
    description:
      'Digital headquarters for independent leaders and citizens in Kenya.',
  },
};

const themeInitScript = `
(function() {
  try {
    var pref = localStorage.getItem('independents_theme') || 'system';
    var isDark = pref === 'dark' || (pref === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    var root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased selection:bg-[var(--green-50)] selection:text-[var(--green-700)]">
        <AppStateProvider>
          <AppShell>{children}</AppShell>
        </AppStateProvider>
      </body>
    </html>
  );
}
