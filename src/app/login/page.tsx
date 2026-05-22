"use client";

import { useRouter } from "next/navigation";
import { FormEvent } from "react";

export default function LoginPage() {
  const router = useRouter();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push("/dashboard");
  };

  return (
    <div className="mx-auto max-w-md rounded-xl border border-slate-800 bg-slate-900/40 p-6">
      <h2 className="text-xl font-semibold">Sign in to CropShield AI</h2>
      <p className="mt-1 text-sm text-slate-400">
        Mock authentication — any email proceeds to the dashboard (demo flow).
      </p>
      <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
        <input
          required
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
          placeholder="Email"
          type="email"
        />
        <input
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
          placeholder="Password"
          type="password"
          autoComplete="current-password"
        />
        <button
          type="submit"
          className="w-full rounded-lg bg-emerald-500 px-4 py-2 font-medium text-emerald-950"
        >
          Continue
        </button>
      </form>
    </div>
  );
}
