import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

// Note: Geist Sans is mapped to the Inter variable here so the app builds
// without bundling an external font file. To enable the real Geist Sans,
// install the `geist` package and import `GeistSans` from "geist/font/sans",
// then set the CSS variable `--font-geist-sans` to GeistSans.variable.
export const metadata: Metadata = {
  metadataBase: new URL("https://ikawari.com"),
  title: {
    default: "Ikawari — Transferts d'argent et de crédit vers le Mali",
    template: "%s · Ikawari"
  },
  description:
    "Envoyez de l'argent et du crédit au Mali instantanément avec Ikawari. Rapide, sécurisé et abordable. 1 € de frais fixes, paiements Visa/Mastercard, intégration Orange Money.",
  keywords: [
    "transfert argent Mali",
    "Orange Money Mali",
    "envoi crédit Mali",
    "Ikawari",
    "fintech Mali",
    "envoi argent Afrique"
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://ikawari.com",
    title: "Ikawari — Transferts d'argent et de crédit vers le Mali",
    description:
      "Rapide, sécurisé, 1 € de frais fixes. Paiements Visa/Mastercard, intégration Orange Money.",
    siteName: "Ikawari"
  },
  twitter: {
    card: "summary_large_image",
    title: "Ikawari — Transferts vers le Mali",
    description: "Rapide, sécurisé, 1 € de frais fixes."
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  themeColor: "#0B2545",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    name: "Ikawari",
    url: "https://ikawari.com",
    description:
      "Plateforme de transfert d'argent et de crédit vers le Mali avec intégration Orange Money.",
    areaServed: ["FR", "ML", "BE", "DE", "IT", "ES"],
    feesAndCommissionsSpecification: "1 EUR de frais fixes par transaction",
    paymentAccepted: ["Visa", "Mastercard"]
  };

  return (
    <html
      lang="fr"
      className={`${inter.variable}`}
      style={{
        // Geist Sans fallback — points at Inter until the real font is wired.
        ["--font-geist-sans" as string]: "var(--font-inter)"
      }}
    >
      <body className="bg-mist font-sans text-ink-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
