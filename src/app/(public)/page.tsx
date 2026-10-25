import Link from "next/link";
import Reveal from "@/components/Reveal";
import Tilt from "@/components/Tilt";
import HeroFX from "@/components/HeroFX";

export default function Home() {
  const paths = [
    { href: "/tutoring", tag: "For students", title: "Get free tutoring", body: "Math and reading, one-on-one, in the language that's easiest for you. No cost.", cta: "Request a tutor" },
    { href: "/classes", tag: "Watch anytime", title: "Free video lessons", body: "Short lessons from our own tutors in math, reading, and English. Watch whenever you want.", cta: "Watch videos" },
    { href: "/lgbtq", tag: "Support", title: "LGBTQ+ youth", body: "Learn as yourself. Your name and pronouns respected, help here if you need it.", cta: "See support" },
    { href: "/join", tag: "For volunteers", title: "Become a tutor", body: "An hour a week changes things for a kid who's falling behind. We'll match you.", cta: "Sign up to tutor" },
  ];

  const tools = [
    "Khan Academy", "Duolingo", "CommonLit", "PhET", "StoryWeaver",
    "BBC Learning English", "Project Gutenberg", "ReadTheory", "Desmos",
  ];

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border">
        <HeroFX />
        <div className="relative mx-auto max-w-6xl px-5 py-24 text-center">
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-ink-soft fade-up">
            <span className="h-1.5 w-1.5 rounded-full bg-good" />
            Free, and in your language
          </div>
          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight2 text-ink sm:text-[3.4rem] fade-up">
            Tutoring that reaches{" "}
            <span className="text-gradient">multilingual students</span>.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-soft fade-up">
            We run free tutoring across four towns, one-on-one and in the language that&apos;s
            easiest for each student. No cost, no catch.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3 fade-up">
            <Link href="/tutoring" className="btn-primary shine px-5 py-2.5 text-base">
              Get free tutoring
            </Link>
            <Link href="/impact" className="btn-ghost px-5 py-2.5 text-base">
              See our impact
            </Link>
          </div>

        </div>
      </section>

      <Link href="/learn" className="group block overflow-hidden border-b border-border bg-surface py-7">
        <div className="mx-auto mb-3 max-w-6xl px-5 text-center text-xs font-medium uppercase tracking-wider text-ink-faint">
          Free tools our tutors point students to - tap to explore
        </div>
        <div className="relative [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="marquee gap-12 pr-12">
            {[...tools, ...tools].map((t, i) => (
              <span key={i} className="text-xl font-bold text-ink/25 transition-colors group-hover:text-ink/50">
                {t}
              </span>
            ))}
          </div>
        </div>
      </Link>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {paths.map((p, i) => (
            <Reveal key={p.href} delay={i * 80}>
              <Tilt className="h-full">
                <Link
                  href={p.href}
                  className="card group flex h-full flex-col p-6 shadow-card transition-shadow duration-300 hover:shadow-lift"
                >
                  <div className="text-xs font-semibold uppercase tracking-wider text-brand">{p.tag}</div>
                  <h3 className="mt-2 text-lg font-semibold text-ink">{p.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm text-ink-soft">{p.body}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand">
                    {p.cta}
                    <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-4">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-8 shadow-card sm:p-10">
            <div className="aurora" />
            <div className="relative grid items-center gap-8 lg:grid-cols-2">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-ink-soft">
                  <span className="live-dot inline-block h-2 w-2 rounded-full bg-brand" />
                  New · Lessons in the app
                </div>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight2 text-ink">
                  Learn <span className="text-gradient">English &amp; Math</span>, free.
                </h2>
                <p className="mt-2 text-ink-soft">
                  Grammar lessons in the style of Wren &amp; Martin, and math by age group following
                  the NCERT syllabus - with a worked example for every topic.
                </p>
                <ul className="mt-4 space-y-1.5 text-sm text-ink-soft">
                  {["Read full lessons right in the page", "Math sorted by your age group", "Worked examples, no account"].map((b) => (
                    <li key={b} className="flex items-center gap-2">
                      <span className="text-good">✓</span> {b}
                    </li>
                  ))}
                </ul>
                <Link href="/lessons" className="btn-primary shine mt-6 inline-flex px-5 py-2.5 text-base">
                  Start learning →
                </Link>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-5 shadow-lift">
                <div className="mb-2 flex items-center gap-2 text-xs">
                  <span className="chip bg-brand-soft text-brand">Grammar</span>
                  <span className="chip bg-surface-2 text-ink-soft">Articles</span>
                </div>
                <p className="font-semibold text-ink">A, an, or the?</p>
                <p className="mt-2 text-sm text-ink-soft">
                  Use <span className="font-medium text-ink">a</span> before a consonant sound and{" "}
                  <span className="font-medium text-ink">an</span> before a vowel sound. Use{" "}
                  <span className="font-medium text-ink">the</span> for something specific.
                </p>
                <div className="mt-3 space-y-1.5 rounded-lg bg-surface-2/60 p-3 text-sm text-ink">
                  <div><span className="mr-2 text-brand">›</span>an honest man (vowel sound)</div>
                  <div><span className="mr-2 text-brand">›</span>a university (yoo-sound)</div>
                  <div><span className="mr-2 text-brand">›</span>the sun is bright</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="text-center">
            <div className="text-xs font-semibold uppercase tracking-wider text-brand">How it works</div>
            <h2 className="mt-2 text-2xl font-bold text-ink">Three steps, no cost.</h2>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              { n: "1", t: "Tell us what you need", b: "Fill the short form. A first name, a grade, and a subject is enough to start." },
              { n: "2", t: "We match you with a tutor", b: "Someone who knows the subject and, wherever we can, speaks your language." },
              { n: "3", t: "Meet every week and improve", b: "One-on-one, every week. We keep track of how it is going so you can see it working." },
            ].map((step, i) => (
              <Reveal key={step.n} delay={i * 90}>
                <div className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-lg font-extrabold text-brand">
                    {step.n}
                  </div>
                  <h3 className="mt-3 font-semibold text-ink">{step.t}</h3>
                  <p className="mx-auto mt-1.5 max-w-xs text-sm text-ink-soft">{step.b}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/tutoring" className="btn-primary shine px-5 py-2.5 text-base">Request a tutor</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 text-center">
        <h2 className="text-2xl font-bold text-ink">Want to help out?</h2>
        <p className="mx-auto mt-2 max-w-xl text-ink-soft">
          We&apos;re always looking for tutors and centers to partner with. An hour a week makes a
          difference.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/join" className="btn-primary px-5 py-2.5 text-base">Sign up to tutor</Link>
          <Link href="/login" className="btn-ghost px-5 py-2.5 text-base">Tutor log in</Link>
        </div>
      </section>
    </div>
  );
}
