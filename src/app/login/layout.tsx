import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Connexion",
  description:
    "Connectez-vous à Vinyl Finder pour gérer vos vinyles favoris et créer votre collection personnalisée.",
  openGraph: {
    title: "Connexion - Vinyl Finder",
    description: "Connectez-vous pour accéder à votre collection de vinyles.",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
