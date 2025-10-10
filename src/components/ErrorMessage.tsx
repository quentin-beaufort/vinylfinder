import { XCircleIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";

export interface ErrorMessageProps {
  title?: string;
  message: string;
  showBackButton?: boolean;
  onRetry?: () => void;
}

export default function ErrorMessage({
  title = "Une erreur est survenue",
  message,
  showBackButton = false,
  onRetry,
}: ErrorMessageProps) {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8">
      <div className="w-20 h-20 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-4">
        <XCircleIcon className="w-12 h-12 text-red-600 dark:text-red-400" />
      </div>
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6 text-center max-w-md">
        {message}
      </p>
      <div className="flex gap-4">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="px-6 py-3 bg-[#c96442] text-white rounded-lg hover:bg-[#b55736] transition-colors font-medium"
          >
            Réessayer
          </button>
        )}
        {showBackButton && (
          <button
            type="button"
            onClick={() => router.back()}
            className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
          >
            Retour
          </button>
        )}
      </div>
    </div>
  );
}
