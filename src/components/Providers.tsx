"use client";

import { SessionProvider } from "next-auth/react";
import Navigation from "@/components/Navigation";

export function Providers({
  children,
  session,
}: {
  children: React.ReactNode;
  session: any;
}) {
  return (
    <SessionProvider session={session}>
      <Navigation />
      {children}
    </SessionProvider>
  );
}
