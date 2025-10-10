"use client";

import { TrashIcon } from "@heroicons/react/24/outline";
import { useTransition } from "react";
import { removeFavoriteAction } from "@/lib/actions";

export function RemoveFavoriteButton({ discogsId }: { discogsId: string }) {
  const [isPending, startTransition] = useTransition();

  const handleRemove = () => {
    startTransition(async () => {
      const result = await removeFavoriteAction(discogsId);
      if (!result.success) {
        console.error("Error removing favorite:", result.error);
      }
    });
  };

  return (
    <button
      type="button"
      onClick={handleRemove}
      disabled={isPending}
      className="absolute top-2 right-2 w-10 h-10 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg disabled:cursor-not-allowed"
      title="Retirer des favoris"
    >
      {isPending ? (
        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
      ) : (
        <TrashIcon className="w-5 h-5" />
      )}
    </button>
  );
}
