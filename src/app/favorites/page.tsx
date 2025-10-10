import { auth } from "@/lib/auth";
import { getFavoritesAction } from "@/lib/actions";
import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  HeartIcon,
  MusicalNoteIcon,
  CalendarIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";
import { RemoveFavoriteButton } from "@/components/RemoveFavoriteButton";

export const metadata: Metadata = {
  title: "Mes Favoris",
  description:
    "Gérez votre collection de vinyles favoris. Accédez rapidement à tous les albums que vous avez sauvegardés.",
  openGraph: {
    title: "Mes Favoris - Vinyl Finder",
    description: "Ma collection personnelle de vinyles favoris.",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default async function FavoritesPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login?callbackUrl=/favorites");
  }

  const result = await getFavoritesAction();

  if (!result.success || !result.data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="text-center">
          <div className="w-20 h-20 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <XCircleIcon className="w-12 h-12 text-red-600 dark:text-red-400" />
          </div>
          <p className="text-lg text-gray-700 dark:text-gray-300">
            {result.error || "Une erreur est survenue"}
          </p>
        </div>
      </div>
    );
  }

  const favorites = result.data;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-8 pb-20 sm:p-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg">
              <HeartIcon className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-red-600 bg-clip-text text-transparent">
              Mes Favoris
            </h1>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              Connecté en tant que{" "}
              <span className="font-semibold text-[#c96442] dark:text-[#D27C60]">
                {session?.user?.name || session?.user?.email}
              </span>
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              {favorites.length > 0
                ? `Vous avez ${favorites.length} vinyle${favorites.length > 1 ? "s" : ""} dans vos favoris`
                : "Vous n'avez pas encore de favoris"}
            </p>
          </div>
        </div>

        {favorites.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm">
            <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <MusicalNoteIcon className="w-12 h-12 text-gray-400 dark:text-gray-500" />
            </div>
            <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 font-medium">
              Aucun vinyle favori pour le moment
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#c96442] to-[#D27C60] text-white rounded-lg hover:from-[#b55736] hover:to-[#c26e54] transition-all font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <MusicalNoteIcon className="w-5 h-5" />
              Commencer la recherche
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {favorites.map((favorite) => (
              <div
                key={favorite.id}
                className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 relative border border-gray-200 dark:border-gray-700 hover:border-[#D27C60] dark:hover:border-[#D27C60]"
              >
                <Link href={`/vinyl/${favorite.discogsId}`} className="block">
                  <div className="aspect-square relative bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600">
                    {favorite.coverImage ? (
                      <Image
                        src={favorite.coverImage}
                        alt={favorite.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <MusicalNoteIcon className="w-16 h-16 text-gray-400 dark:text-gray-500" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold mb-1 line-clamp-2 group-hover:text-[#c96442] dark:group-hover:text-[#D27C60] transition-colors">
                      {favorite.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-1">
                      {favorite.artist}
                    </p>
                    <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      {favorite.year && (
                        <p className="flex items-center gap-1.5">
                          <CalendarIcon className="w-4 h-4" />
                          {favorite.year}
                        </p>
                      )}
                      {favorite.genre && (
                        <p className="line-clamp-1 flex items-center gap-1.5">
                          <MusicalNoteIcon className="w-4 h-4" />
                          {favorite.genre}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>

                {/* Bouton de suppression */}
                <RemoveFavoriteButton discogsId={favorite.discogsId} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
