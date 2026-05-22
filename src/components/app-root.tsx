"use client";

import { ReactNode } from "react";
import { AppShell } from "@/components/app-shell";
import { RoleProvider } from "@/components/role-context";

export function AppRoot({ children }: { children: ReactNode }) {
  return (
    <RoleProvider>
      <AppShell>{children}</AppShell>
    </RoleProvider>
  );
}
