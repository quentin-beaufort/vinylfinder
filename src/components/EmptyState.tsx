import { MusicalNoteIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import type { ComponentType } from "react";

export interface EmptyStateProps {
  icon?: ComponentType<{ className?: string }>;
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}

export default function EmptyState({
  icon: IconComponent = MusicalNoteIcon,
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
}: EmptyStateProps) {
  const ActionButton = () => {
    if (!actionLabel) return null;

    const buttonClasses =
      "inline-block px-6 py-3 bg-[#c96442] text-white rounded-lg hover:bg-[#b55736] transition-colors font-medium";

    if (actionHref) {
      return (
        <Link href={actionHref} className={buttonClasses}>
          {actionLabel}
        </Link>
      );
    }

    if (onAction) {
      return (
        <button type="button" onClick={onAction} className={buttonClasses}>
          {actionLabel}
        </button>
      );
    }

    return null;
  };

  return (
    <div className="text-center py-16">
      <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-full flex items-center justify-center mx-auto mb-6">
        <IconComponent className="w-12 h-12 text-gray-400 dark:text-gray-500" />
      </div>
      <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-gray-100">
        {title}
      </h2>
      {description && (
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
          {description}
        </p>
      )}
      <ActionButton />
    </div>
  );
}
