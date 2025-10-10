import {
  ArrowLeftIcon,
  ExclamationTriangleIcon,
  HomeIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";

interface NotFoundProps {
  title?: string;
  message?: string;
  showBackButton?: boolean;
  showHomeButton?: boolean;
  showSearchButton?: boolean;
  icon?: "warning" | "search" | "default";
}

export default function NotFound({
  title = "Aucun résultat trouvé",
  message = "Désolé, nous n'avons pas pu trouver ce que vous cherchez.",
  showBackButton = true,
  showHomeButton = true,
  showSearchButton = false,
  icon = "default",
}: NotFoundProps) {
  const renderIcon = () => {
    const iconClasses = "w-16 h-16 text-[#c96442] dark:text-[#D27C60]";

    switch (icon) {
      case "warning":
        return <ExclamationTriangleIcon className={iconClasses} />;
      case "search":
        return <MagnifyingGlassIcon className={iconClasses} />;
      default:
        return (
          <div className="text-8xl font-bold text-[#c96442] dark:text-[#D27C60]">
            404
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-2xl w-full text-center">
        {/* Icône/Badge */}
        <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-[#f5e6df] to-[#f7ebe6] dark:from-[#c96442]/20 dark:to-[#D27C60]/20 rounded-full mb-8 shadow-lg">
          {renderIcon()}
        </div>

        {/* Titre */}
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#c96442] to-[#D27C60] bg-clip-text text-transparent">
          {title}
        </h1>

        {/* Message */}
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
          {message}
        </p>

        {/* Boutons d'action */}
        <div className="flex flex-wrap gap-4 justify-center">
          {showBackButton && (
            <button
              type="button"
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all font-medium shadow-md hover:shadow-lg border border-gray-200 dark:border-gray-700"
            >
              <ArrowLeftIcon className="w-5 h-5" />
              Retour
            </button>
          )}

          {showHomeButton && (
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#c96442] to-[#D27C60] text-white rounded-lg hover:from-[#b55736] hover:to-[#c26e54] transition-all font-medium shadow-md hover:shadow-lg"
            >
              <HomeIcon className="w-5 h-5" />
              Accueil
            </Link>
          )}

          {showSearchButton && (
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#c96442] to-[#D27C60] text-white rounded-lg hover:from-[#b55736] hover:to-[#c26e54] transition-all font-medium shadow-md hover:shadow-lg"
            >
              <MagnifyingGlassIcon className="w-5 h-5" />
              Nouvelle recherche
            </Link>
          )}
        </div>

        {/* Suggestions optionnelles */}
        <div className="mt-12 p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
            Suggestions :
          </h3>
          <ul className="text-left text-gray-600 dark:text-gray-400 space-y-2 max-w-md mx-auto">
            <li className="flex items-start gap-2">
              <span className="text-[#c96442] dark:text-[#D27C60] mt-1">•</span>
              <span>Vérifiez l'orthographe de votre recherche</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#c96442] dark:text-[#D27C60] mt-1">•</span>
              <span>Essayez des mots-clés plus généraux</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#c96442] dark:text-[#D27C60] mt-1">•</span>
              <span>Recherchez par artiste ou label plutôt que par titre</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
