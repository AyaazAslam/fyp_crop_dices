import Link from "next/link";
import { SectionCard } from "@/components/ui";
import { city, disease, diseaseCatalogue } from "@/lib/mockData";

const modes = [
  {
    href: "/detect/image",
    title: "Image Detection",
    description:
      "Upload a leaf photo from the field. Vision model classifies disease, confidence, and severity.",
    accent: "from-emerald-500/20 to-emerald-500/5",
  },
  {
    href: "/detect/text",
    title: "Text Detection",
    description:
      "Describe symptoms in Urdu or English. LLM analyzes your description and returns a likely diagnosis.",
    accent: "from-cyan-500/20 to-cyan-500/5",
  },
  {
    href: "/detect/voice",
    title: "Voice Detection",
    description:
      "Record a voice note about the crop condition. Audio is transcribed and classified.",
    accent: "from-violet-500/20 to-violet-500/5",
  },
];

export default function DetectHubPage() {
  return (
    <div className="space-y-6">
      <SectionCard
        title="AI Detection Studio"
        subtitle={`Pick an input mode. Region: ${city}. Mock classifier includes ${diseaseCatalogue.length} disease profiles (e.g. ${disease}, tomato blight, potato late blight).`}
      >
        <div className="grid gap-4 md:grid-cols-3">
          {modes.map((mode) => (
            <Link
              key={mode.href}
              href={mode.href}
              className={`group rounded-xl border border-slate-800 bg-gradient-to-br ${mode.accent} p-5 transition hover:border-emerald-500/40`}
            >
              <h3 className="text-lg font-semibold">{mode.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{mode.description}</p>
              <p className="mt-4 text-sm text-emerald-300 group-hover:translate-x-1 transition">
                Open {mode.title.toLowerCase()} -&gt;
              </p>
            </Link>
          ))}
        </div>
      </SectionCard>

      <div className="flex flex-wrap gap-2">
        <Link
          href="/detect/history"
          className="inline-flex rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-200 hover:bg-emerald-500/20"
        >
          View session history
        </Link>
      </div>

      <SectionCard
        title="How detection works"
        subtitle="Pluggable engine - swap mock for real model later"
      >
        <ol className="list-decimal space-y-2 pl-5 text-sm text-slate-300">
          <li>
            UI page collects an input (image file, symptom text, or voice clip).
          </li>
          <li>
            Engine layer at <code>src/lib/detection</code> routes to a mock or
            real client based on environment.
          </li>
          <li>
            Result returns disease, confidence, severity, and rationale. Same
            shape across all three modes.
          </li>
          <li>
            User is offered a one-click jump to the AI Advisor for full
            treatment guidance.
          </li>
        </ol>
      </SectionCard>
    </div>
  );
}
