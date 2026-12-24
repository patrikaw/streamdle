import './globals.css';
import Script from 'next/script';
import { Inter } from 'next/font/google';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata = {
  title: 'Streamdle — El Wordle de Streamers en Español',
  description: '7 juegos diarios de streamers hispanos de Twitch y Kick: adiviná por pistas, foto, emojis, categorías, frases y edad. ¡Nuevo reto cada día!',
  keywords: 'streamerdle, wordle streamers, wordle de streamers, juego streamers, adivinar streamer, wordle español, streamers hispanos, twitch wordle, kick wordle',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-icon.png',
    shortcut: '/icon.png',
  },
  openGraph: {
    title: 'Streamdle — ¿Cuánto sabés de tus streamers favoritos?',
    description: 'Adiviná streamers hispanohablantes en varios juegos diarios.',
    url: 'https://streamdle.net',
    siteName: 'Streamdle',
    images: [{ url: 'https://streamdle.net/og-image.jpg', width: 1200, height: 630 }],
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Streamdle',
    description: '¿Cuánto sabés de tus streamers favoritos?',
    images: ['https://streamdle.net/og-image.jpg'],
  },
  verification: {
    google: 'xHolM5K2MY7kQJyWcckrSVRZgRsAohrAqh8qHjDOHOg',
  },
};

// Modo de consentimiento: en el EEE, Reino Unido y Suiza nada se guarda hasta que el visitante acepta el mensaje de Google
// (AdSense → Privacidad y mensajes, con el modo de consentimiento activado). Tiene que ejecutarse antes que cualquier etiqueta.
const REGIONES_CONSENTIMIENTO = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IS', 'IE', 'IT', 'LV', 'LI', 'LT', 'LU', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'GB', 'CH'];
const permisos = (v) => ({ ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
const CONSENTIMIENTO = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',${JSON.stringify({ ...permisos('denied'), region: REGIONES_CONSENTIMIENTO, wait_for_update: 500 })});
gtag('consent','default',${JSON.stringify(permisos('granted'))});`;

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={inter.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: CONSENTIMIENTO }} />
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" crossOrigin="anonymous" />
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9797476509112947"
          crossOrigin="anonymous"
          strategy="lazyOnload"
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-MDVFG17P7S"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            gtag('js', new Date());
            gtag('config', 'G-MDVFG17P7S');
          `}
        </Script>
      </head>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}