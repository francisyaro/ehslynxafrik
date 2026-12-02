import type { Metadata } from 'next';
import '@/styles/globals.css';
import { QuoteCartProvider } from '@/context/QuoteCartContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: {
    default: 'EHS LYNX AFRIK | Hygiène Industrielle, Métrologie & Formation OHTA en Afrique',
    template: '%s | EHS LYNX AFRIK',
  },
  description:
    "Branche africaine de EHS LYNX LLC (USA). Évaluation des risques d'exposition professionnelle, distribution d'équipements de métrologie, analyses toxicologiques aux USA et formation certifiante iCertOHTA.",
  keywords: [
    'EHS LYNX AFRIK',
    'Hygiène industrielle Afrique',
    'OHTA Afrique francophone',
    'iCertOHTA',
    'Métrologie bruit poussières',
    'SVANTEK Burkina Faso',
    'QuantiFit2 OHD',
    'SlateSafety',
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <QuoteCartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </QuoteCartProvider>
      </body>
    </html>
  );
}
