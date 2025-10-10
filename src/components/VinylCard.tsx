"use client";

import {
  CalendarIcon,
  GlobeAltIcon,
  MusicalNoteIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";

export interface VinylCardProps {
  id: string | number;
  title: string;
  coverImage?: string;
  year?: string;
  genre?: string | string[];
  country?: string;
  artist?: string;
  onRemove?: () => void;
}

export default function VinylCard({
  id,
  title,
  coverImage,
  year,
  genre,
  country,
  artist,
  onRemove,
}: VinylCardProps) {
  const genreText = Array.isArray(genre) ? genre.join(", ") : genre;

  return (
    <div className="group relative bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
      <Link href={`/vinyl/${id}`} className="block">
        <div className="aspect-square relative bg-gray-200 dark:bg-gray-700">
          {coverImage ? (
            <Image
              src={coverImage}
              alt={title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <MusicalNoteIcon className="w-16 h-16" />
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-semibold mb-1 line-clamp-2 group-hover:text-[#c96442] transition-colors">
            {title}
          </h3>
          {artist && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              {artist}
            </p>
          )}
          <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
            {year && (
              <p className="flex items-center gap-1.5">
                <CalendarIcon className="w-4 h-4" />
                {year}
              </p>
            )}
            {genreText && (
              <p className="line-clamp-1 flex items-center gap-1.5">
                <MusicalNoteIcon className="w-4 h-4" />
                {genreText}
              </p>
            )}
            {country && (
              <p className="flex items-center gap-1.5">
                <GlobeAltIcon className="w-4 h-4" />
                {country}
              </p>
            )}
          </div>
        </div>
      </Link>

      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="absolute top-2 right-2 w-10 h-10 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg z-10"
          title="Retirer des favoris"
          aria-label="Retirer des favoris"
        >
          <XMarkIcon className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
