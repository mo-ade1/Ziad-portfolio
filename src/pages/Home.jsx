import { Link } from "react-router-dom";
import { ArrowRight, Award, Network, ShieldCheck } from "lucide-react";
import NetworkGraphic from "../components/NetworkGraphic";
import { profile, certifications, skills } from "../data/content";

const stats = [
  { icon: Award, label: "Certifications", value: certifications.length },
  { icon: Network, label: "CCNA Modules Completed", value: 3 },
  { icon: ShieldCheck, label: "Training Hours Logged", value: "280+" },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden scan-grid">
        <div className="mx-auto max-w-6xl px-6 pt-36 pb-24 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-signal mb-5">
              WHOIS ./{profile.name.replace(" ", "_").toLowerCase()}
            </p>
            <h1 className="font-display text-5xl sm:text-6xl font-semibold leading-[1.05] text-ink">
              {profile.name}
            </h1>
            <p className="mt-4 text-lg text-ink-dim max-w-md">
              {profile.role} — {profile.tagline}
            </p>
            <p className="mt-6 text-ink-dim max-w-md leading-relaxed">
              Securing networks starts with understanding them. I build, break, and
              defend network infrastructure — from routing and switching to
              firewall policy and threat intelligence.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-lg bg-signal px-5 py-3 text-sm font-semibold text-bg hover:opacity-90 transition-opacity"
              >
                View Certifications
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 text-sm font-semibold text-ink hover:border-signal transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          <NetworkGraphic className="max-w-sm mx-auto" />
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-14 grid sm:grid-cols-3 gap-8">
          {stats.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-4">
              <div className="rounded-lg border border-line p-2.5 text-signal">
                <Icon size={20} />
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-ink">{value}</p>
                <p className="text-sm text-ink-dim mt-1">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="font-mono text-xs tracking-[0.2em] text-signal mb-3">CORE STACK</p>
          <h2 className="font-display text-2xl font-semibold text-ink mb-8">
            What I work with
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {skills.map((s) => (
              <div key={s.group} className="rounded-xl border border-line bg-surface-2 p-5">
                <p className="text-sm font-semibold text-ink mb-3">{s.group}</p>
                <ul className="space-y-2">
                  {s.items.map((item) => (
                    <li key={item} className="text-sm text-ink-dim font-mono">
                      · {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
