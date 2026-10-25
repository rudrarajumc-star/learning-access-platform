import Link from "next/link";
import Reveal from "@/components/Reveal";
import { SITE_STATS } from "@/lib/siteStats";

export const metadata = {
  title: "Impact",
  description: "Our reach so far - students, sessions delivered, tutor and student hours, towns, and what families say.",
};

const testimonials = [
  {
    quote: "I tried to convince my son about using online videos but he would never focus. After my brother signed him up to this, he actually started focusing.",
    who: "Parent of a 5th grade student",
    where: "Bhimavaram",
  },
  {
    quote: "I love the fact that he is so punctual.",
    who: "Parent of a 1st grade student",
    where: "",
  },
  {
    quote: "Rudra Bhai is one of the nicest teachers I've ever had.",
    who: "Student, 2nd grade",
    where: "Online",
  },
];

export default function ImpactPage() {
  const stats = [
    { value: SITE_STATS.signedUp.toLocaleString(), label: "Students signed up" },
    { value: SITE_STATS.attended.toLocaleString(), label: "Students who attended" },
    { value: `${SITE_STATS.sessions.toLocaleString()}+`, label: "Sessions delivered" },
    { value: SITE_STATS.tutorHours.toLocaleString(), label: "Tutor hours" },
    { value: `${SITE_STATS.studentHours.toLocaleString()}+`, label: "Student hours" },
    { value: SITE_STATS.towns, label: "Towns" },
  ];

  return (
    <div>
      <section className="border-b border-border">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <div className="text-xs font-semibold uppercase tracking-wider text-brand">Impact</div>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight2 text-ink sm:text-4xl">
            Our reach so far.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-soft">
            Free tutoring, in students&apos; own languages, across {SITE_STATS.towns} towns - with
            most of our students in Hyderabad.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14">
        <h2 className="text-xl font-semibold text-ink">By the numbers</h2>
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={(i % 3) * 70}>
              <div className="card p-6 text-center">
                <div className="text-3xl font-bold text-brand">{s.value}</div>
                <div className="mt-1 text-sm text-ink-soft">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-sm text-ink-faint">
          Counted from our tracking records. Our first sessions (Dec 2024) weren&apos;t fully
          logged, so these totals are conservative.
        </p>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-5xl px-5 py-14">
          <h2 className="text-xl font-semibold text-ink">What families and students say</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.who} delay={i * 90}>
                <figure className="card flex h-full flex-col p-6">
                  <div className="text-2xl text-brand">&ldquo;</div>
                  <blockquote className="flex-1 text-sm leading-relaxed text-ink">{t.quote}</blockquote>
                  <figcaption className="mt-4 border-t border-border pt-3 text-xs text-ink-faint">
                    <span className="font-semibold text-ink-soft">{t.who}</span>
                    {t.where ? ` · ${t.where}` : ""}
                    <span className="mt-0.5 block">Translated from Telugu</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <p className="mt-4 text-xs text-ink-faint">
            These quotes were translated into English from Telugu. We leave out names to protect
            students&apos; privacy.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14 text-center">
        <h2 className="text-xl font-semibold text-ink">Want to be one of the next?</h2>
        <div className="mt-5 flex justify-center gap-3">
          <Link href="/tutoring" className="btn-primary shine px-5 py-2.5 text-base">Get free tutoring</Link>
          <Link href="/join" className="btn-ghost px-5 py-2.5 text-base">Volunteer</Link>
        </div>
      </section>
    </div>
  );
}
