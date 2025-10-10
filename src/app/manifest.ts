import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vinyl Finder - Recherche de vinyles sur Discogs",
    short_name: "Vinyl Finder",
    description:
      "Recherchez, découvrez et sauvegardez vos vinyles favoris depuis la base de données Discogs.",
    start_url: "/",
    display: "standalone",
    background_color: "#1f2937",
    theme_color: "#c96442",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    categories: ["music", "entertainment", "lifestyle"],
    lang: "fr",
    dir: "ltr",
    orientation: "portrait-primary",
  };
}
