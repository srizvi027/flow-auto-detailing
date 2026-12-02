import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/components/ui";
import { BIZ } from "@/lib/data";

const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const desc = "Servicio móvil de detailing automotriz en Jersey City, NY, NJ y PA. Detallado, lavado de motor, calipers, corrección de pintura y window tint.";
export const metadata: Metadata = {
  title: "FLOW AUTO DETAILING | Mobile Auto Detailing Jersey City, NY, NJ & PA",
  description: desc,
  openGraph: { title: "FLOW AUTO DETAILING", description: desc, type: "website", locale: "es_US", images: [{ url: "/images/polish.png", alt: "FLOW AUTO DETAILING" }] },
  icons: { icon: "/images/logo.png" },
};

const ld = {
  "@context": "https://schema.org", "@type": "AutoDetailing", name: BIZ.name, telephone: "+15513583791",
  sameAs: [BIZ.ig], image: "/images/polish.png",
  address: { "@type": "PostalAddress", addressLocality: "Jersey City", addressRegion: "NJ", addressCountry: "US" },
  areaServed: ["Jersey City, NJ", "New York", "New Jersey", "Pennsylvania"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${space.variable} ${inter.variable}`}>
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
