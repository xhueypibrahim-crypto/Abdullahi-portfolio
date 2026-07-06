import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { personal } from "@/lib/data";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = "https://abdullahi-ibrahim-ahmed.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${personal.name} | ${personal.headline}`,
    template: `%s | ${personal.name}`,
  },
  description: personal.careerGoal,
  keywords: [
    "Abdullahi Ibrahim Ahmed",
    "Finance Graduate",
    "Bachelor of Commerce",
    "FinTech",
    "Somalia Finance",
    "Master's Scholarship",
    "Accounts and Finance",
  ],
  authors: [{ name: personal.name }],
  creator: personal.name,
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${personal.name} | ${personal.headline}`,
    description: personal.careerGoal,
    siteName: personal.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${personal.name} | ${personal.headline}`,
    description: personal.careerGoal,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personal.name,
    jobTitle: personal.titles,
    description: personal.careerGoal,
    address: {
      "@type": "PostalAddress",
      addressLocality: personal.location,
    },
    email: `mailto:${personal.email}`,
    sameAs: [personal.linkedin, personal.github],
  };

  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-navy-900">{children}</body>
    </html>
  );
}
