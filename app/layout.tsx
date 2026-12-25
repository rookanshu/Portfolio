import type { ReactNode } from 'react';
import { IBM_Plex_Mono, Instrument_Serif, Space_Grotesk } from 'next/font/google';
import IntroLoader from '../components/IntroLoader';
import AnimatedBackground from '../components/AnimatedBackground';
import CommandPalette from '../components/CommandPalette';
import ScrollControls from '../components/ScrollControls';
import { ThemeProvider } from '../components/ThemeProvider';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata = {
  title: 'Himanshu Bhandari — Software Developer',
  description: 'Engineering notebook and selected software work by Himanshu Bhandari.',
  metadataBase: new URL('https://himanshu-bhandari-portfolio.vercel.app'),
  openGraph: {
    title: 'Himanshu Bhandari — Software Developer',
    description: 'Selected software work and engineering notes by Himanshu Bhandari.',
    type: 'website',
  },
};

const themeInitScript = `
(function(){
  try {
    var raw = localStorage.getItem('hb-portfolio-prefs-v2');
    var p = raw ? JSON.parse(raw) : {};
    var r = document.documentElement;
    r.setAttribute('data-theme', p.theme || 'paper');
    r.setAttribute('data-accent', p.accent || 'terracotta');
    r.setAttribute('data-font', p.fontMode || 'technical');
    r.setAttribute('data-grid', p.gridOverlay === false ? 'off' : 'on');
    r.setAttribute('data-atmosphere', p.atmosphere === false ? 'off' : 'on');
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>
          <div className="drafting-grid-overlay" aria-hidden="true" />
          <IntroLoader />
          <AnimatedBackground />
          <ScrollControls />
          <CommandPalette />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
