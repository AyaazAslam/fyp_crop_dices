"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useMemo, useState } from "react";
import type { AppRole } from "@/components/role-context";
import { useAppRole } from "@/components/role-context";
import { FarmerRouteGuard } from "@/components/farmer-route-guard";
import { alerts } from "@/lib/mockData";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/detect", label: "Detect" },
  { href: "/advisor", label: "Advisor" },
  { href: "/cases", label: "Cases" },
  { href: "/insights", label: "Insights" },
  { href: "/alerts", label: "Alerts" },
  { href: "/reports", label: "Reports" },
  { href: "/admin", label: "Admin" },
] as const;

const roleNavMap: Record<AppRole, readonly (typeof navItems)[number][]> = {
  Admin: [...navItems],
  Expert: navItems.filter((item) => item.href !== "/admin"),
  Farmer: navItems.filter(
    (item) =>
      item.href === "/dashboard" ||
      item.href === "/detect" ||
      item.href === "/advisor",
  ),
};

const quickActions = [
  { href: "/detect", label: "Open Detection Hub" },
  { href: "/detect/image", label: "New image detection" },
  { href: "/detect/text", label: "New text detection" },
  { href: "/detect/voice", label: "New voice detection" },
  { href: "/detect/history", label: "Session detection history" },
  { href: "/advisor", label: "AI Advisor" },
  { href: "/cases", label: "Open case queue" },
  { href: "/alerts", label: "Review outbreak alerts" },
  { href: "/reports", label: "Generate monthly report" },
] as const;

const farmerPaletteActions = quickActions.filter(
  (item) =>
    item.href.startsWith("/detect") ||
    item.href === "/advisor",
);

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { role, setRole } = useAppRole();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const currentNav = useMemo(() => roleNavMap[role], [role]);

  const paletteLinks = role === "Farmer" ? farmerPaletteActions : [...quickActions];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
      if (event.key === "Escape") {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 text-slate-100">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[260px_1fr]">
        <aside className="border-r border-slate-800/80 bg-slate-900/50 p-5 backdrop-blur-xl">
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.2em] text-emerald-400">
              CropShield AI
            </p>
            <h1 className="mt-2 text-xl font-semibold">Enterprise Console</h1>
            <p className="mt-1 text-sm text-slate-400">Bahawalpur region</p>
          </div>
          <div className="mb-4">
            <label
              htmlFor="role"
              className="text-xs uppercase tracking-[0.2em] text-slate-400"
            >
              Active Role
            </label>
            <select
              id="role"
              value={role}
              onChange={(event) => setRole(event.target.value as AppRole)}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-sm"
            >
              <option>Admin</option>
              <option>Expert</option>
              <option>Farmer</option>
            </select>
          </div>
          <nav className="space-y-2">
            {currentNav.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/dashboard" &&
                  pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block rounded-lg px-3 py-2 text-sm transition ${
                    active
                      ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/50"
                      : "text-slate-300 hover:bg-slate-800 hover:text-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>
        <main className="p-4 sm:p-6 lg:p-8">
          <header className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-900/40 p-4 backdrop-blur-xl">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                District Coverage
              </p>
              <p className="text-lg font-semibold">
                Bahawalpur - Multi-crop mock operations
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-300"
              >
                Command Palette
              </button>
              <button
                type="button"
                onClick={() => setNotificationsOpen((prev) => !prev)}
                className="relative rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300"
              >
                Notifications
                <span className="ml-2 rounded-full bg-rose-500 px-1.5 py-0.5 text-[10px] text-white">
                  {alerts.length}
                </span>
              </button>
            </div>
          </header>
          {notificationsOpen ? (
            <div className="mb-4 rounded-xl border border-slate-800 bg-slate-900/70 p-4 backdrop-blur">
              <p className="text-sm font-semibold">District alerts (mock data)</p>
              <ul className="mt-2 space-y-3 text-sm text-slate-300">
                {alerts.map((item) => (
                  <li key={item.id} className="border-b border-slate-800 pb-3 last:border-0">
                    <p className="font-medium text-slate-100">{item.title}</p>
                    <p className="text-xs uppercase tracking-[0.15em] text-slate-500">
                      {item.level} · {item.date}
                    </p>
                    <p className="mt-1">{item.message}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <FarmerRouteGuard>{children}</FarmerRouteGuard>
        </main>
      </div>
      {paletteOpen ? (
        <div className="fixed inset-0 z-50 bg-slate-950/70 p-4 backdrop-blur-sm">
          <div className="mx-auto mt-20 max-w-xl rounded-xl border border-slate-800 bg-slate-900 p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold">Quick Actions</h2>
              <button
                type="button"
                onClick={() => setPaletteOpen(false)}
                className="rounded bg-slate-800 px-2 py-1 text-xs"
              >
                Esc
              </button>
            </div>
            <div className="space-y-2">
              {paletteLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setPaletteOpen(false)}
                  className="block rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2 text-sm hover:border-emerald-500/40"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
