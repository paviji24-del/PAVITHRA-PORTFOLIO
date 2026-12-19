import { IBM_Plex_Sans_Condensed, Source_Serif_4 } from 'next/font/google';
import profile from '../lib/profile';
import './globals.css';

const plex = IBM_Plex_Sans_Condensed({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex',
  display: 'swap',
});

const serif = Source_Serif_4({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata = {
  title: `${profile.name}, ${profile.credentials} | Chemical and petrochemical engineering`,
  description:
    `${profile.name}: chemical and petrochemical engineering educator. B.Tech Petrochemical Technology gold medalist, ` +
    'M.Tech Chemical Engineering, research in extraction, biofuels and wastewater treatment.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plex.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
