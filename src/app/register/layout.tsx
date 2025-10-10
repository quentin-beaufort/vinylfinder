import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Créer un compte",
  description:
    "Créez votre compte Vinyl Finder gratuitement pour sauvegarder vos vinyles favoris et gérer votre collection personnelle.",
  openGraph: {
    title: "Créer un compte - Vinyl Finder",
    description:
      "Rejoignez Vinyl Finder et commencez à construire votre collection de vinyles.",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function RegisterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
