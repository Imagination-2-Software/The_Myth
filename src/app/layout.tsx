import type { Metadata } from "next";
import { Cinzel, Manrope } from "next/font/google";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { BUSINESS_INFO } from "@/data/business";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Myth — Varanasi",
  description:
    "Modern Egyptian mythology meets underground luxury nightlife in Varanasi.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NightClub",
    name: BUSINESS_INFO.name,
    telephone: BUSINESS_INFO.phone.display,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${BUSINESS_INFO.address.floor}, ${BUSINESS_INFO.address.street}`,
      addressLocality: BUSINESS_INFO.address.city,
      addressRegion: BUSINESS_INFO.address.state,
      addressCountry: "IN",
    },
    openingHours: "Mo-Su 15:00-00:00",
    sameAs: [BUSINESS_INFO.instagram.url],
    hasMap: BUSINESS_INFO.maps.searchUrl,
  };

  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
