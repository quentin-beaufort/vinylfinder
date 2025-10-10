import {
  ArrowLeftIcon,
  CalendarIcon,
  CircleStackIcon,
  DocumentTextIcon,
  GlobeAltIcon,
  MusicalNoteIcon,
  TagIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FavoriteButton } from "@/components/FavoriteButton";
import { checkIsFavoriteAction, getVinylDetailsAction } from "@/lib/actions";
import { auth } from "@/lib/auth";

// Générer les metadata dynamiques pour le SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const vinylResult = await getVinylDetailsAction(id);

  if (!vinylResult.success || !vinylResult.data) {
    return {
      title: "Vinyle introuvable",
      description: "Ce vinyle n'existe pas ou a été supprimé.",
    };
  }

  const vinyl = vinylResult.data;
  const artistNames =
    vinyl.artists?.map((a) => a.name).join(", ") || "Artiste inconnu";
  const title = `${vinyl.title} - ${artistNames}`;
  const description = `${vinyl.title} par ${artistNames}${vinyl.year ? ` (${vinyl.year})` : ""}. ${vinyl.genres?.join(", ") || ""}${vinyl.styles?.length ? ` - ${vinyl.styles.join(", ")}` : ""}`;

  return {
    title,
    description,
    keywords: [
      vinyl.title,
      artistNames,
      ...(vinyl.genres || []),
      ...(vinyl.styles || []),
      vinyl.country || "",
      "vinyle",
      "disque",
      "album",
    ].filter(Boolean),
    openGraph: {
      title,
      description,
      type: "music.album",
      images:
        vinyl.images?.[0]?.uri || vinyl.cover_image || vinyl.thumb
          ? [
              {
                url:
                  vinyl.images?.[0]?.uri ||
                  vinyl.cover_image ||
                  vinyl.thumb ||
                  "",
                width: vinyl.images?.[0]?.width || 600,
                height: vinyl.images?.[0]?.height || 600,
                alt: title,
              },
            ]
          : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images:
        vinyl.images?.[0]?.uri || vinyl.cover_image || vinyl.thumb
          ? [vinyl.images?.[0]?.uri || vinyl.cover_image || vinyl.thumb || ""]
          : [],
    },
  };
}

export default async function VinylDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await auth();

  const vinylResult = await getVinylDetailsAction(id);

  if (!vinylResult.success || !vinylResult.data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="text-center">
          <div className="w-20 h-20 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <XCircleIcon className="w-12 h-12 text-red-600 dark:text-red-400" />
          </div>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
            {vinylResult.error || "Vinyle non trouvé"}
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#c96442] to-[#D27C60] text-white rounded-lg hover:from-[#b55736] hover:to-[#c26e54] transition-all font-medium shadow-lg"
          >
            Retour à la recherche
          </Link>
        </div>
      </div>
    );
  }

  const vinyl = vinylResult.data;

  // Vérifier si c'est un favori
  const favoriteResult = await checkIsFavoriteAction(id);
  const isFavorite =
    favoriteResult.success && favoriteResult.data
      ? favoriteResult.data.isFavorite
      : false;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-8 pb-20 sm:p-20">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/"
          className="mb-6 px-4 py-2 text-[#c96442] dark:text-[#D27C60] hover:text-[#b55736] dark:hover:text-[#e89578] font-medium flex items-center gap-2 w-fit"
        >
          <ArrowLeftIcon className="w-5 h-5" />
          Retour
        </Link>

        <div className="space-y-8">
          {/* Container 1 : Image, bouton favoris, titre et infos basiques */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
            <div className="grid md:grid-cols-[400px_1fr] lg:grid-cols-[450px_1fr] gap-8">
              {/* Colonne 1 : Image et bouton favori */}
              <div className="space-y-4">
                <div className="aspect-square relative bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-xl overflow-hidden shadow-xl border border-gray-200 dark:border-gray-700">
                  {vinyl.images?.[0]?.uri ||
                  vinyl.cover_image ||
                  vinyl.thumb ? (
                    <Image
                      src={
                        vinyl.images?.[0]?.uri ||
                        vinyl.cover_image ||
                        vinyl.thumb
                      }
                      alt={vinyl.title}
                      fill
                      className="object-cover"
                      priority
                      sizes="(max-width: 768px) 90vw, 450px"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <MusicalNoteIcon className="w-24 h-24 text-gray-400 dark:text-gray-500" />
                    </div>
                  )}
                </div>

                {/* Bouton favori */}
                <FavoriteButton
                  discogsId={id}
                  title={vinyl.title}
                  artist={
                    vinyl.artists?.map((a) => a.name).join(", ") ||
                    "Unknown Artist"
                  }
                  year={vinyl.year}
                  thumb={vinyl.thumb}
                  coverImage={vinyl.cover_image}
                  genre={vinyl.genres}
                  label={vinyl.labels?.map((l) => l.name)}
                  isFavorite={isFavorite}
                  isAuthenticated={!!session?.user}
                />
              </div>

              {/* Colonne 2 : Titre et infos basiques */}
              <div className="space-y-6">
                <div>
                  <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-[#c96442] to-[#D27C60] bg-clip-text text-transparent">
                    {vinyl.title}
                  </h1>
                  <p className="text-xl text-gray-600 dark:text-gray-400">
                    {vinyl.artists?.map((a) => a.name).join(", ") ||
                      "Unknown Artist"}
                  </p>
                </div>

                {/* Infos générales */}
                <div className="grid grid-cols-2 gap-4">
                  {vinyl.year && (
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1 flex items-center gap-1">
                        <CalendarIcon className="w-4 h-4" />
                        Année
                      </p>
                      <p className="font-semibold">{vinyl.year}</p>
                    </div>
                  )}
                  {vinyl.country && (
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1 flex items-center gap-1">
                        <GlobeAltIcon className="w-4 h-4" />
                        Pays
                      </p>
                      <p className="font-semibold">{vinyl.country}</p>
                    </div>
                  )}
                  {vinyl.genres && vinyl.genres.length > 0 && (
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1 flex items-center gap-1">
                        <MusicalNoteIcon className="w-4 h-4" />
                        Genre
                      </p>
                      <p className="font-semibold">{vinyl.genres.join(", ")}</p>
                    </div>
                  )}
                  {vinyl.styles && vinyl.styles.length > 0 && (
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        Style
                      </p>
                      <p className="font-semibold line-clamp-2">
                        {vinyl.styles.join(", ")}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Container 2 : Label, Format, Tracklist, Notes sur 2 colonnes */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Labels */}
            {vinyl.labels && vinyl.labels.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
                <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <span className="w-8 h-8 bg-gradient-to-br from-[#f5e6df] to-[#f7ebe6] dark:from-[#c96442]/20 dark:to-[#D27C60]/20 rounded-lg flex items-center justify-center">
                    <TagIcon className="w-5 h-5 text-[#c96442] dark:text-[#D27C60]" />
                  </span>
                  Label
                </h2>
                <div className="space-y-2">
                  {vinyl.labels.map((label) => (
                    <div
                      key={`${label.name}-${label.catno}`}
                      className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-0"
                    >
                      <span className="font-medium">{label.name}</span>
                      <span className="text-gray-600 dark:text-gray-400 font-mono text-sm">
                        {label.catno}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Formats */}
            {vinyl.formats && vinyl.formats.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
                <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <span className="w-8 h-8 bg-gradient-to-br from-[#f5e6df] to-[#f7ebe6] dark:from-[#c96442]/20 dark:to-[#D27C60]/20 rounded-lg flex items-center justify-center">
                    <CircleStackIcon className="w-5 h-5 text-[#c96442] dark:text-[#D27C60]" />
                  </span>
                  Format
                </h2>
                <div className="space-y-3">
                  {vinyl.formats.map((format) => (
                    <div key={`${format.name}-${format.qty}`} className="py-2">
                      <p className="font-semibold">
                        {format.qty} × {format.name}
                      </p>
                      {format.descriptions && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {format.descriptions.join(", ")}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tracklist */}
            {vinyl.tracklist && vinyl.tracklist.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 bg-gradient-to-br from-[#f5e6df] to-[#f7ebe6] dark:from-[#c96442]/20 dark:to-[#D27C60]/20 rounded-lg flex items-center justify-center">
                    <MusicalNoteIcon className="w-5 h-5 text-[#c96442] dark:text-[#D27C60]" />
                  </span>
                  Tracklist
                </h2>
                <div className="space-y-1">
                  {vinyl.tracklist.map((track) => (
                    <div
                      key={`${track.position}-${track.title}`}
                      className="flex justify-between py-2 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                    >
                      <div className="flex gap-3 flex-1 min-w-0">
                        <span className="text-gray-600 dark:text-gray-400 font-mono text-sm min-w-[3ch]">
                          {track.position}
                        </span>
                        <span className="truncate">{track.title}</span>
                      </div>
                      {track.duration && (
                        <span className="text-gray-600 dark:text-gray-400 font-mono text-sm ml-4">
                          {track.duration}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Notes */}
            {vinyl.notes && (
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
                <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <span className="w-8 h-8 bg-gradient-to-br from-[#f5e6df] to-[#f7ebe6] dark:from-[#c96442]/20 dark:to-[#D27C60]/20 rounded-lg flex items-center justify-center">
                    <DocumentTextIcon className="w-5 h-5 text-[#c96442] dark:text-[#D27C60]" />
                  </span>
                  Notes
                </h2>
                <p className="text-sm whitespace-pre-wrap text-gray-700 dark:text-gray-300 leading-relaxed">
                  {vinyl.notes}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
