import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { auth } from "@/lib/auth";
import { Providers } from "@/components/Providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vinylfinder.app"),
  title: {
    default: "Vinyl Finder - Recherche de vinyles sur Discogs",
    template: "%s | Vinyl Finder",
  },
  description:
    "Recherchez, découvrez et sauvegardez vos vinyles favoris depuis la base de données Discogs. Des millions de vinyles, artistes et labels à explorer.",
  keywords: [
    "vinyle",
    "vinyl",
    "discogs",
    "musique",
    "collection",
    "disque",
    "album",
    "artiste",
    "label",
    "recherche musique",
  ],
  authors: [{ name: "Vinyl Finder" }],
  creator: "Vinyl Finder",
  publisher: "Vinyl Finder",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://vinylfinder.app",
    siteName: "Vinyl Finder",
    title: "Vinyl Finder - Recherche de vinyles sur Discogs",
    description:
      "Recherchez, découvrez et sauvegardez vos vinyles favoris depuis la base de données Discogs.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Vinyl Finder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vinyl Finder - Recherche de vinyles sur Discogs",
    description:
      "Recherchez, découvrez et sauvegardez vos vinyles favoris depuis la base de données Discogs.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers session={session}>{children}</Providers>
      </body>
    </html>
  );
}
