import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { FloatingCallButton } from "../components/layout/FloatingCallButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://www.highpointtreepros.com";
const businessName = "High Point Tree Pros";
const businessPhone = "+1-030-105-22223";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Tree Service High Point NC | High Point Tree Pros",
    template: "%s | High Point Tree Pros",
  },
  description:
    "Local, licensed, and insured tree service in High Point, NC. Expert tree removal, emergency tree work, trimming, pruning, stump grinding, and storm damage cleanup.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: businessName,
    title: "Tree Service High Point NC | High Point Tree Pros",
    description:
      "Trusted local tree service in High Point, NC providing safe tree removal, trimming, pruning, stump grinding, and 24/7 emergency storm damage cleanup.",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "High Point Tree Pros - Tree Service High Point NC",
      },
    ],
  },
  alternates: {
    canonical: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Tree Service High Point NC | High Point Tree Pros",
    description:
      "Professional tree removal, trimming, stump grinding, and emergency tree service in High Point, NC and nearby areas.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "TreeService",
    name: businessName,
    url: siteUrl,
    telephone: businessPhone,
    image: `${siteUrl}/logo.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "",
      addressLocality: "High Point",
      addressRegion: "NC",
      postalCode: "",
      addressCountry: "US",
    },
    areaServed: [
      "High Point NC",
      "Greensboro NC",
      "Jamestown NC",
      "Archdale NC",
      "Thomasville NC",
    ],
    geo: {
      "@type": "GeoCoordinates",
      latitude: 35.9557,
      longitude: -80.0053,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "07:00",
        closes: "19:00",
      },
    ],
    sameAs: [],
  };

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-emerald-50/40 text-emerald-950 antialiased`}
      >
        <Header />
        <main className="mx-auto min-h-screen max-w-6xl px-4 pt-6 lg:px-6">
          {children}
        </main>
        <Footer />
        <FloatingCallButton />
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
      </body>
    </html>
  );
}

