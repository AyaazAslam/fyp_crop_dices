"use client";

import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";
import { AppRole, useAppRole } from "@/components/role-context";

const BLOCKED_FOR_FARMER: readonly string[] = [
  "/cases",
  "/insights",
  "/alerts",
  "/reports",
  "/admin",
];

function isBlockedForRole(pathname: string, role: AppRole) {
  if (role !== "Farmer") return false;
  return BLOCKED_FOR_FARMER.some((prefix) => pathname.startsWith(prefix));
}

export function FarmerRouteGuard({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { role } = useAppRole();

  useEffect(() => {
    if (isBlockedForRole(pathname, role)) {
      router.replace("/dashboard");
    }
  }, [pathname, role, router]);

  if (isBlockedForRole(pathname, role)) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-6 text-sm text-slate-400">
        Redirecting to dashboard — this screen is not available in Farmer role
        (demo).
      </div>
    );
  }

  return children;
}
