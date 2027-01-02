import type { Metadata } from 'next'
import { EnglishHomePage } from '@/components/landing/LocalizedHomePage'
import { LOCALES } from '@/lib/locales'

export const metadata: Metadata = {
  title: 'WolfBot Community — Free Self-Hosted Trading Bot for Windows & Linux',
  description:
    'Free self-hosted unified trading platform for Windows and Linux. Connect crypto exchanges, futures, MT5 markets and TradingView alerts through one intelligent interface.',
  // Reciprocal of the hreflang cluster advertised by /vi, /de, ...
  alternates: {
    canonical: 'https://community.wolfbot.io/',
    languages: {
      en: 'https://community.wolfbot.io/',
      ...Object.fromEntries(LOCALES.map((l) => [l.hreflang, `https://community.wolfbot.io/${l.urlSegment}`])),
      'x-default': 'https://community.wolfbot.io/',
    },
  },
}

export default function HomePage() {
  return <EnglishHomePage />
}
