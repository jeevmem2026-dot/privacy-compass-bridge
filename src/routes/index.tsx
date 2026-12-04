import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { JURIS, TOPICS, analyze } from "@/lib/regs";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "LEXFORGE — Cross-Jurisdictional Regulatory Conflict Resolver" },
    { name: "description", content: "Compare regulations across jurisdictions, detect conflicts and get a harmonized compliance path." },
    { property: "og:title", content: "LEXFORGE — Regulatory Conflict Resolver" },
    { property: "og:description", content: "Detect and resolve cross-border regulatory conflicts." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Index,
});

const badge: Record<string, string> = { high: "bg-destructive text-destructive-foreground", medium: "bg-accent text-accent-foreground", none: "bg-muted text-muted-foreground" };

function Index() {
  const [sel, setSel] = useState<string[]>(["eu", "cn", "us-ca"]);
  const toggle = (id: string) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  return (
    <main className="min-h-screen px-6 py-12 max-w-6xl mx-auto">
      <p className="font-mono text-xs tracking-[0.3em] text-primary">LEXFORGE</p>
      <h1 className="font-display text-5xl mt-2">Resolve regulatory conflicts across borders.</h1>
      <p className="text-muted-foreground mt-3 max-w-2xl">Pick the jurisdictions you operate in. We flag where rules collide and forge a single compliance path — always satisfying the strictest regime.</p>
      <div className="flex flex-wrap gap-2 mt-8">
        {JURIS.map((j) => (
          <button key={j.id} onClick={() => toggle(j.id)}
            className={`px-4 py-2 rounded-full border text-sm transition ${sel.includes(j.id) ? "bg-primary text-primary-foreground border-primary" : "border-border hover:bg-secondary"}`}>
            {j.name} <span className="opacity-60 font-mono">· {j.law}</span>
          </button>
        ))}
      </div>
      {sel.length < 2 ? <p className="mt-10 text-muted-foreground">Select at least two jurisdictions to compare.</p> :
      <div className="mt-10 space-y-6">
        {TOPICS.map((t) => { const a = analyze(t, sel); return (
          <section key={t.id} className="rounded-xl border bg-card p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl">{t.name}</h2>
              <span className={`text-xs font-mono uppercase px-3 py-1 rounded-full ${badge[a.level]}`}>{a.level === "none" ? "aligned" : `${a.level} conflict`}</span>
            </div>
            <div className="grid md:grid-cols-3 gap-3 mt-4">
              {a.rs.map(({ j, r }) => (
                <div key={j.id} className="rounded-lg bg-secondary p-3">
                  <div className="text-sm font-semibold">{j.name}</div>
                  <div className="text-sm text-muted-foreground mt-1">{r.text}</div>
                  <div className="mt-2 h-1 rounded bg-border"><div className="h-1 rounded bg-primary" style={{ width: `${r.strictness * 20}%` }} /></div>
                </div>))}
            </div>
            {a.winner && <p className="mt-4 text-sm border-l-2 border-primary pl-3"><b>Resolution:</b> adopt the {a.winner.j.law} standard — "{a.winner.r.text}" — as your global baseline.</p>}
          </section>); })}
      </div>}
      <p className="mt-12 text-xs text-muted-foreground">Informational only, not legal advice.</p>
    </main>
  );
}
