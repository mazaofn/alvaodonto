import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MotionGate } from "@/components/motion/motion";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500"],
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alvaodonto.vercel.app/"),
  title: {
    default: "ALVA — Odontologia contemporânea",
    template: "%s · ALVA",
  },
  description:
    "Uma experiência digital contemporânea para uma marca de odontologia que combina cuidado, precisão e sofisticação. Projeto demonstrativo da Zentrix Interactive.",
  publisher: "Zentrix Interactive",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "ALVA — Odontologia contemporânea",
    description:
      "Uma experiência digital contemporânea para uma marca de odontologia que combina cuidado, precisão e sofisticação. Projeto demonstrativo da Zentrix Interactive.",
    url: "https://alvaodonto.vercel.app/",
    siteName: "Zentrix Interactive",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "ALVA — Odontologia contemporânea",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ALVA — Odontologia contemporânea",
    description:
      "Uma experiência digital contemporânea para uma marca de odontologia que combina cuidado, precisão e sofisticação. Projeto demonstrativo da Zentrix Interactive.",
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#faf7f1" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${instrument.variable}`}
    >
      <body>
        <MotionGate />
        <a href="#conteudo" className="sr-only">
          Pular para o conteúdo
        </a>
        <SiteHeader />
        <main id="conteudo" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "ALVA — Odontologia contemporânea",
              url: "https://alvaodonto.vercel.app/",
              inLanguage: "pt-BR",
              description:
                "Uma experiência digital contemporânea para uma marca de odontologia que combina cuidado, precisão e sofisticação. Projeto demonstrativo da Zentrix Interactive.",
              publisher: {
                "@type": "Organization",
                name: "Zentrix Interactive",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
