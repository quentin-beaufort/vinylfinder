"use client";

import {
  ArrowRightOnRectangleIcon,
  HeartIcon,
  MagnifyingGlassIcon,
  MusicalNoteIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";
import { HeartIcon as HeartIconSolid } from "@heroicons/react/24/solid";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";

export default function Navigation() {
  const { data: session, status } = useSession();
  const pathname = usePathname();

  // Ne pas afficher la navigation sur les pages login/register
  if (pathname === "/login" || pathname === "/register") {
    return null;
  }

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-white/90 dark:bg-gray-900/90 border-b border-gray-200 dark:border-gray-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 font-bold text-xl group"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[#c96442] to-[#D27C60] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-md">
              <MusicalNoteIcon className="w-6 h-6 text-white" />
            </div>
            <span className="bg-gradient-to-r from-[#c96442] to-[#D27C60] bg-clip-text text-transparent">
              Vinyl Finder
            </span>
          </Link>

          {/* Navigation principale */}
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                pathname === "/"
                  ? "bg-[#f5e6df] dark:bg-[#c96442]/20 text-[#c96442] dark:text-[#D27C60]"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              <MagnifyingGlassIcon className="w-5 h-5" />
              <span className="hidden sm:inline">Recherche</span>
            </Link>

            {status === "authenticated" ? (
              <>
                <Link
                  href="/favorites"
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                    pathname === "/favorites"
                      ? "bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
                >
                  {pathname === "/favorites" ? (
                    <HeartIconSolid className="w-5 h-5" />
                  ) : (
                    <HeartIcon className="w-5 h-5" />
                  )}
                  <span className="hidden sm:inline">Favoris</span>
                </Link>

                {/* Menu utilisateur */}
                <div className="flex items-center gap-3 ml-2 pl-3 border-l border-gray-200 dark:border-gray-700">
                  <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <UserCircleIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {session?.user?.name || session?.user?.email}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => signOut({ callbackUrl: "/login" })}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-700 dark:hover:to-gray-600 transition-all font-medium shadow-sm"
                  >
                    <ArrowRightOnRectangleIcon className="w-5 h-5" />
                    <span className="hidden sm:inline">Déconnexion</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all font-medium"
                >
                  <UserCircleIcon className="w-5 h-5" />
                  <span>Connexion</span>
                </Link>
                <Link
                  href="/register"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#c96442] to-[#D27C60] text-white hover:from-[#b55736] hover:to-[#c26e54] transition-all font-medium shadow-md hover:shadow-lg"
                >
                  <span>S'inscrire</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
