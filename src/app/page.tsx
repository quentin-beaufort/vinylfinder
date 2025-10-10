"use client";

import {
  CalendarIcon,
  ChevronDoubleLeftIcon,
  ChevronDoubleRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ExclamationCircleIcon,
  GlobeAltIcon,
  MagnifyingGlassIcon,
  MusicalNoteIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import NotFound from "@/components/NotFound";
import type { DiscogsSearchResult } from "@/types/discogs";

interface PaginationInfo {
  page: number;
  pages: number;
  per_page: number;
  items: number;
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<DiscogsSearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const [loadingVinylId, setLoadingVinylId] = useState<number | null>(null);

  const handleSearch = useCallback(
    async (e?: React.FormEvent, page = 1) => {
      if (e) e.preventDefault();
      if (!query.trim()) return;

      setLoading(true);
      setError(null);
      setHasSearched(true);

      try {
        const response = await fetch(
          `/api/search?q=${encodeURIComponent(query)}&type=release&page=${page}`,
        );

        if (!response.ok) {
          throw new Error("Search failed");
        }

        const data = await response.json();
        setResults(data.results || []);
        setPagination(data.pagination || null);
        setCurrentPage(page);

        // Scroll vers le haut lors du changement de page
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (err) {
        setError("Une erreur est survenue lors de la recherche");
        console.error(err);
      } finally {
        setLoading(false);
      }
    },
    [query],
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* En-tête */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#c96442] to-[#D27C60] rounded-2xl shadow-lg mb-6">
            <MusicalNoteIcon className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-[#c96442] to-[#D27C60] bg-clip-text text-transparent">
            Vinyl Finder
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Découvrez et explorez des millions de vinyles depuis Discogs
          </p>
        </div>

        {/* Formulaire de recherche */}
        <form onSubmit={handleSearch} className="mb-12">
          <div className="flex flex-col gap-6 max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-6 w-6 text-gray-400" />
              </div>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher un vinyle..."
                className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-lg focus:outline-none focus:ring-2 focus:ring-[#c96442] focus:border-transparent transition-all shadow-sm hover:shadow-md"
              />
              <button
                type="submit"
                disabled={loading || !query.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2 bg-gradient-to-r from-[#c96442] to-[#D27C60] text-white rounded-lg hover:from-[#b55736] hover:to-[#c26e54] disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed transition-all font-medium shadow-md hover:shadow-lg"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      role="status"
                      aria-label="Recherche en cours"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Recherche...
                  </span>
                ) : (
                  "Rechercher"
                )}
              </button>
            </div>
          </div>
        </form>

        {/* Message d'erreur */}
        {error && (
          <div className="max-w-4xl mx-auto mb-8">
            <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-4 rounded-lg shadow-sm">
              <div className="flex items-center">
                <ExclamationCircleIcon className="h-6 w-6 text-red-500 mr-3 flex-shrink-0" />
                <p className="text-red-700 dark:text-red-300 font-medium">
                  {error}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Résultats */}
        {hasSearched && !loading && (
          <div className="mb-12">
            {/* En-tête des résultats */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {pagination
                    ? `${pagination.items.toLocaleString()} résultat${pagination.items > 1 ? "s" : ""}`
                    : results.length > 0
                      ? `${results.length} résultat${results.length > 1 ? "s" : ""}`
                      : "Aucun résultat"}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {pagination &&
                    `Page ${pagination.page} sur ${pagination.pages}`}
                </p>
              </div>
              {results.length > 0 && (
                <div className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                  <MusicalNoteIcon className="w-5 h-5" />
                  <span>20 résultats par page</span>
                </div>
              )}
            </div>

            {/* Résultats vides */}
            {results.length === 0 ? (
              <NotFound
                title="Aucun résultat trouvé"
                message={`Aucun vinyle trouvé pour "${query}".`}
                showBackButton={false}
                showSearchButton={false}
                icon="search"
              />
            ) : (
              <>
                {/* Grille de résultats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {results.map((result) => {
                    // Filtrer les images invalides (spacer.gif, images vides, etc.)
                    const hasValidImage =
                      (result.cover_image || result.thumb) &&
                      !(result.cover_image || result.thumb).includes(
                        "spacer.gif",
                      );

                    return (
                      <Link
                        key={result.id}
                        href={`/vinyl/${result.id}`}
                        onClick={() => setLoadingVinylId(result.id)}
                        className="group block bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 dark:border-gray-700"
                      >
                        <div className="aspect-square relative bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800">
                          {loadingVinylId === result.id ? (
                            <div className="w-full h-full flex items-center justify-center">
                              <svg
                                className="animate-spin h-12 w-12 text-[#c96442]"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                role="status"
                                aria-label="Chargement en cours"
                              >
                                <circle
                                  className="opacity-25"
                                  cx="12"
                                  cy="12"
                                  r="10"
                                  stroke="currentColor"
                                  strokeWidth="4"
                                />
                                <path
                                  className="opacity-75"
                                  fill="currentColor"
                                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                />
                              </svg>
                            </div>
                          ) : hasValidImage ? (
                            <Image
                              src={result.cover_image || result.thumb}
                              alt={result.title}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                              <MusicalNoteIcon className="w-16 h-16 mb-2" />
                              <span className="text-xs font-medium">
                                Pas d'image
                              </span>
                            </div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <div className="p-5">
                          <h3 className="font-bold text-lg mb-3 line-clamp-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#c96442] group-hover:to-[#D27C60] transition-all">
                            {result.title}
                          </h3>
                          <div className="space-y-2">
                            {result.year && (
                              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                <CalendarIcon className="w-4 h-4 flex-shrink-0" />
                                <span>{result.year}</span>
                              </div>
                            )}
                            {result.genre && result.genre.length > 0 && (
                              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                <MusicalNoteIcon className="w-4 h-4 flex-shrink-0" />
                                <span className="line-clamp-1">
                                  {result.genre.join(", ")}
                                </span>
                              </div>
                            )}
                            {result.country && (
                              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                <GlobeAltIcon className="w-4 h-4 flex-shrink-0" />
                                <span>{result.country}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                {/* Pagination */}
                {pagination && pagination.pages > 1 && (
                  <div className="mt-12 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                    <div className="flex justify-center items-center gap-2 flex-wrap">
                      {/* Bouton Première page */}
                      <button
                        type="button"
                        onClick={() => handleSearch(undefined, 1)}
                        disabled={currentPage === 1 || loading}
                        className="p-2.5 rounded-lg bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-600 dark:hover:to-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md"
                        title="Première page"
                      >
                        <ChevronDoubleLeftIcon className="w-5 h-5" />
                      </button>

                      {/* Bouton Page précédente */}
                      <button
                        type="button"
                        onClick={() => handleSearch(undefined, currentPage - 1)}
                        disabled={currentPage === 1 || loading}
                        className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-600 dark:hover:to-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md flex items-center gap-2 font-medium"
                      >
                        <ChevronLeftIcon className="w-4 h-4" />
                        <span className="hidden sm:inline">Précédent</span>
                      </button>

                      {/* Numéros de pages */}
                      <div className="flex gap-1.5">
                        {(() => {
                          const pages = [];
                          const maxVisible = 5;
                          let startPage = Math.max(
                            1,
                            currentPage - Math.floor(maxVisible / 2),
                          );
                          const endPage = Math.min(
                            pagination.pages,
                            startPage + maxVisible - 1,
                          );

                          if (endPage - startPage < maxVisible - 1) {
                            startPage = Math.max(1, endPage - maxVisible + 1);
                          }

                          if (startPage > 1) {
                            pages.push(
                              <button
                                type="button"
                                key={1}
                                onClick={() => handleSearch(undefined, 1)}
                                className="px-4 py-2 rounded-lg bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 border border-gray-200 dark:border-gray-600 transition-all shadow-sm font-medium"
                              >
                                1
                              </button>,
                            );
                            if (startPage > 2) {
                              pages.push(
                                <span
                                  key="ellipsis-start"
                                  className="px-3 py-2 text-gray-400 font-medium"
                                >
                                  ...
                                </span>,
                              );
                            }
                          }

                          for (let i = startPage; i <= endPage; i++) {
                            pages.push(
                              <button
                                type="button"
                                key={i}
                                onClick={() => handleSearch(undefined, i)}
                                disabled={i === currentPage || loading}
                                className={`px-4 py-2 rounded-lg transition-all shadow-sm font-medium ${
                                  i === currentPage
                                    ? "bg-gradient-to-r from-[#c96442] to-[#D27C60] text-white shadow-lg ring-2 ring-[#D27C60]/30 dark:ring-[#D27C60]"
                                    : "bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 border border-gray-200 dark:border-gray-600"
                                } disabled:cursor-default`}
                              >
                                {i}
                              </button>,
                            );
                          }

                          if (endPage < pagination.pages) {
                            if (endPage < pagination.pages - 1) {
                              pages.push(
                                <span
                                  key="ellipsis-end"
                                  className="px-3 py-2 text-gray-400 font-medium"
                                >
                                  ...
                                </span>,
                              );
                            }
                            pages.push(
                              <button
                                type="button"
                                key={pagination.pages}
                                onClick={() =>
                                  handleSearch(undefined, pagination.pages)
                                }
                                className="px-4 py-2 rounded-lg bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 border border-gray-200 dark:border-gray-600 transition-all shadow-sm font-medium"
                              >
                                {pagination.pages}
                              </button>,
                            );
                          }

                          return pages;
                        })()}
                      </div>

                      {/* Bouton Page suivante */}
                      <button
                        type="button"
                        onClick={() => handleSearch(undefined, currentPage + 1)}
                        disabled={currentPage === pagination.pages || loading}
                        className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-600 dark:hover:to-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md flex items-center gap-2 font-medium"
                      >
                        <span className="hidden sm:inline">Suivant</span>
                        <ChevronRightIcon className="w-4 h-4" />
                      </button>

                      {/* Bouton Dernière page */}
                      <button
                        type="button"
                        onClick={() =>
                          handleSearch(undefined, pagination.pages)
                        }
                        disabled={currentPage === pagination.pages || loading}
                        className="p-2.5 rounded-lg bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-600 dark:hover:to-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md"
                        title="Dernière page"
                      >
                        <ChevronDoubleRightIcon className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* Message initial */}
        {!hasSearched && !loading && (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-[#f5e6df] to-[#f7ebe6] dark:from-[#c96442]/30 dark:to-[#D27C60]/30 rounded-full mb-6">
              <MagnifyingGlassIcon className="w-12 h-12 text-[#c96442] dark:text-[#D27C60]" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              Commencez votre recherche
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
              Explorez des millions de vinyles et artistes depuis la base de
              données Discogs
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
