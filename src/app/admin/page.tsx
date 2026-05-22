import { SectionCard, StatusBadge } from "@/components/ui";
import { city, disease } from "@/lib/mockData";

export default function AdminPage() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <SectionCard title="Coverage Configuration" subtitle="Locked scope for current release">
        <div className="space-y-3">
          <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-3">
            <p className="text-sm text-slate-400">District</p>
            <p className="font-medium">{city}</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-3">
            <p className="text-sm text-slate-400">Detectable Disease</p>
            <p className="font-medium">{disease}</p>
          </div>
          <StatusBadge value="Configuration Locked" tone="warn" />
        </div>
      </SectionCard>

      <SectionCard title="User & Roles" subtitle="Enterprise role management mock">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between rounded-lg border border-slate-800 bg-slate-950/70 p-3">
            <span>District Admin</span>
            <span className="text-slate-400">2 users</span>
          </div>
          <div className="flex justify-between rounded-lg border border-slate-800 bg-slate-950/70 p-3">
            <span>Agronomy Expert</span>
            <span className="text-slate-400">4 users</span>
          </div>
          <div className="flex justify-between rounded-lg border border-slate-800 bg-slate-950/70 p-3">
            <span>Field Coordinator</span>
            <span className="text-slate-400">11 users</span>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
