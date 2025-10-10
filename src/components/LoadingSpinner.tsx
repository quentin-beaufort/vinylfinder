import { ArrowPathIcon } from "@heroicons/react/24/outline";

export interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  message?: string;
}

export default function LoadingSpinner({
  size = "md",
  message = "Chargement...",
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  };

  const textSizeClasses = {
    sm: "text-sm",
    md: "text-lg",
    lg: "text-xl",
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[300px]">
      <div className="mb-4">
        <ArrowPathIcon
          className={`${sizeClasses[size]} text-[#c96442] dark:text-[#D27C60] animate-spin`}
        />
      </div>
      <p
        className={`${textSizeClasses[size]} text-gray-600 dark:text-gray-400`}
      >
        {message}
      </p>
    </div>
  );
}
