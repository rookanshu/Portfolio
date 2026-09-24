import type { ReactNode } from 'react';
import IntroLoader from '../components/IntroLoader';
import AnimatedBackground from '../components/AnimatedBackground';
import './globals.css';
export const metadata = { title: 'Himanshu Bhandari — Software Developer', description: 'Engineering notebook and selected software work by Himanshu Bhandari.', metadataBase: new URL('https://himanshubhandari.dev'), openGraph: { title: 'Himanshu Bhandari — Software Developer', description: 'Selected software work and engineering notes by Himanshu Bhandari.', type: 'website' } };
export default function RootLayout({ children }: { children: ReactNode }) { return <html lang="en"><body><IntroLoader /><AnimatedBackground />{children}</body></html>; }
