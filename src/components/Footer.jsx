import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-ink-dim">
        <span>© {new Date().getFullYear()} {profile.fullName}</span>
        <span className="text-signal-dim">status: monitoring · uptime 100%</span>
      </div>
    </footer>
  );
}
