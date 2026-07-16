import { useState } from "react";
import { Mail, Link2, Send } from "lucide-react";
import { profile } from "../data/content";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSend = () => {
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="pt-32 pb-24">
      <section className="mx-auto max-w-4xl px-6">
        <p className="font-mono text-xs tracking-[0.2em] text-signal mb-3">CONTACT</p>
        <h1 className="font-display text-3xl font-semibold text-ink mb-3">
          Let's talk security
        </h1>
        <p className="text-ink-dim max-w-xl mb-10">
          Open to junior network security roles, internships, and collaboration.
          Reach out directly or send a message below.
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 rounded-xl border border-line bg-surface-2 p-4 hover:border-signal transition-colors"
            >
              <Mail size={18} className="text-signal" />
              <span className="text-sm text-ink">{profile.email}</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-line bg-surface-2 p-4 hover:border-signal transition-colors"
            >
              <Link2 size={18} className="text-signal" />
              <span className="text-sm text-ink">LinkedIn Profile</span>
            </a>
          </div>

          <div className="rounded-xl border border-line bg-surface p-6">
            {sent ? (
              <p className="text-sm text-signal font-mono">
                Your email app should now be open with this message ready to send.
              </p>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-ink-dim mb-1.5">Name</label>
                  <input
                    value={form.name}
                    onChange={update("name")}
                    className="w-full rounded-lg bg-bg border border-line px-3 py-2.5 text-sm text-ink focus:outline-none focus:border-signal"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-ink-dim mb-1.5">Email</label>
                  <input
                    value={form.email}
                    onChange={update("email")}
                    type="email"
                    className="w-full rounded-lg bg-bg border border-line px-3 py-2.5 text-sm text-ink focus:outline-none focus:border-signal"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-ink-dim mb-1.5">Message</label>
                  <textarea
                    value={form.message}
                    onChange={update("message")}
                    rows={4}
                    className="w-full rounded-lg bg-bg border border-line px-3 py-2.5 text-sm text-ink focus:outline-none focus:border-signal resize-none"
                    placeholder="Tell me about the opportunity..."
                  />
                </div>
                <button
                  onClick={handleSend}
                  className="inline-flex items-center gap-2 rounded-lg bg-signal px-5 py-2.5 text-sm font-semibold text-bg hover:opacity-90 transition-opacity"
                >
                  Send Message
                  <Send size={15} />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
