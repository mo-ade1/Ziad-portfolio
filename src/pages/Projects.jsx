import { Terminal } from "lucide-react";
import { projects } from "../data/content";

export default function Projects() {
  return (
    <div className="pt-32 pb-24">
      <section className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-xs tracking-[0.2em] text-signal mb-3">PROJECTS & LABS</p>
        <h1 className="font-display text-3xl font-semibold text-ink mb-3">
          Hands-on work
        </h1>
        <p className="text-ink-dim max-w-2xl mb-12">
          Applied labs built alongside each certification track — from network
          design to firewall policy and threat analysis.
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((p) => (
            <div
              key={p.id}
              className="rounded-xl border border-line bg-surface-2 p-6 hover:border-signal transition-colors"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[11px] font-mono text-signal">
                  <Terminal size={12} />
                  {p.tag}
                </span>
              </div>
              <h2 className="font-display text-lg font-semibold text-ink mb-2">
                {p.title}
              </h2>
              <p className="text-sm text-ink-dim leading-relaxed">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tools.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-bg border border-line px-2.5 py-1 text-[11px] font-mono text-ink-dim"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
