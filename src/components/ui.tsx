import { ReactNode } from "react";

export function SectionCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-4 shadow-[0_8px_30px_rgb(0,0,0,0.25)] backdrop-blur-xl">
      <div className="mb-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        {subtitle ? <p className="text-sm text-slate-400">{subtitle}</p> : null}
      </div>
      {children}
    </section>
  );
}

export function MetricCard({
  label,
  value,
  trend,
}: {
  label: string;
  value: string;
  trend: string;
}) {
  return (
    <article className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-4 shadow-[0_8px_30px_rgb(0,0,0,0.2)] backdrop-blur-xl">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
      <p className="mt-1 text-xs text-emerald-300">{trend}</p>
    </article>
  );
}

export function StatusBadge({
  value,
  tone = "neutral",
}: {
  value: string;
  tone?: "neutral" | "success" | "warn" | "danger";
}) {
  const toneClasses = {
    neutral: "border-slate-700 bg-slate-800/80 text-slate-200",
    success: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
    warn: "border-amber-500/40 bg-amber-500/10 text-amber-300",
    danger: "border-rose-500/40 bg-rose-500/10 text-rose-300",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-1 text-xs font-medium ${toneClasses[tone]}`}
    >
      {value}
    </span>
  );
}
