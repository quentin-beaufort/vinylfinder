"use client";

import { HeartIcon, LockClosedIcon } from "@heroicons/react/24/outline";
import { HeartIcon as HeartIconSolid } from "@heroicons/react/24/solid";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toggleFavoriteAction } from "@/lib/actions";

type FavoriteButtonProps = {
  discogsId: string;
  title: string;
  artist: string;
  year?: number;
  thumb?: string;
  coverImage?: string;
  genre?: string[];
  label?: string[];
  isFavorite: boolean;
  isAuthenticated: boolean;
};

export function FavoriteButton({
  discogsId,
  title,
  artist,
  year,
  thumb,
  coverImage,
  genre,
  label,
  isFavorite: initialIsFavorite,
  isAuthenticated,
}: FavoriteButtonProps) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const [isFavorite, setIsFavorite] = useState(initialIsFavorite);

  const handleToggle = () => {
    if (!isAuthenticated) {
      router.push(`/login?callbackUrl=/vinyl/${discogsId}`);
      return;
    }

    startTransition(async () => {
      const result = await toggleFavoriteAction({
        discogsId,
        title,
        artist,
        year,
        thumb,
        coverImage,
        genre,
        label,
      });

      if (result.success && result.data) {
        setIsFavorite(result.data.isFavorite);
      } else {
        console.error("Error toggling favorite:", result.error);
      }
    });
  };

  if (!isAuthenticated) {
    return (
      <button
        type="button"
        onClick={handleToggle}
        className="w-full py-3 px-6 rounded-xl font-medium transition-all bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2"
      >
        <LockClosedIcon className="w-5 h-5" />
        Se connecter pour ajouter aux favoris
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={isPending}
      className={`w-full py-3 px-6 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 ${
        isFavorite
          ? "bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white"
          : "bg-gradient-to-r from-[#c96442] to-[#D27C60] hover:from-[#b55736] hover:to-[#c26e54] text-white"
      }`}
    >
      {isPending ? (
        <>
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          <span>Chargement...</span>
        </>
      ) : isFavorite ? (
        <>
          <HeartIconSolid className="w-5 h-5" />
          <span>Retirer des favoris</span>
        </>
      ) : (
        <>
          <HeartIcon className="w-5 h-5" />
          <span>Ajouter aux favoris</span>
        </>
      )}
    </button>
  );
}
