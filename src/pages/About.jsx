import { GraduationCap, ExternalLink } from "lucide-react";
import { profile, certifications } from "../data/content";

export default function About() {
  return (
    <div className="pt-32 pb-24">
      <section className="mx-auto max-w-6xl px-6 grid md:grid-cols-[220px_1fr] gap-12 items-start">
        <img
          src={profile.photo}
          alt={profile.fullName}
          className="w-40 h-40 md:w-full md:h-auto rounded-2xl object-cover border border-line"
        />
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-signal mb-3">ABOUT</p>
          <h1 className="font-display text-3xl font-semibold text-ink mb-5">
            {profile.fullName}
          </h1>
          <p className="text-ink-dim leading-relaxed max-w-2xl">{profile.bio}</p>

          <div className="mt-8 rounded-xl border border-line bg-surface p-5 max-w-2xl">
            <div className="flex items-start gap-3">
              <GraduationCap size={20} className="text-signal shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-ink">{profile.education.school}</p>
                <p className="text-sm text-ink-dim mt-1">{profile.education.program}</p>
                <p className="text-sm text-ink-dim mt-2 leading-relaxed">
                  {profile.education.detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 mt-24">
        <p className="font-mono text-xs tracking-[0.2em] text-signal mb-3">
          [✓] {certifications.length} VERIFIED CREDENTIALS
        </p>
        <h2 className="font-display text-2xl font-semibold text-ink mb-8">
          Certifications
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert) => (
            <a
              key={cert.id}
              href={cert.image}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-line bg-surface-2 overflow-hidden hover:border-signal transition-colors"
            >
              <div className="aspect-[4/3] overflow-hidden bg-bg">
                <img
                  src={cert.image}
                  alt={cert.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-ink leading-snug">{cert.title}</p>
                  <ExternalLink size={14} className="text-ink-dim shrink-0 mt-0.5" />
                </div>
                <p className="text-xs text-ink-dim mt-2">{cert.issuer}</p>
                <p className="text-xs font-mono text-signal-dim mt-1">{cert.date}</p>
                <p className="text-xs text-ink-dim mt-2">{cert.detail}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
