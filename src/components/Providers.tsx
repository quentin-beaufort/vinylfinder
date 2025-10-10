"use client";

import type { Session } from "next-auth";
import { SessionProvider } from "next-auth/react";
import Navigation from "@/components/Navigation";

export function Providers({
  children,
  session,
}: {
  children: React.ReactNode;
  session: Session | null;
}) {
  return (
    <SessionProvider session={session}>
      <Navigation />
      {children}
    </SessionProvider>
  );
}
