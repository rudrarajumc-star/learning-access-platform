import Link from "next/link";

const paths = [
  { href: "/tutoring", title: "Get free tutoring", body: "Math and reading, one-on-one, in the language that's easiest for you. No cost.", cta: "Request a tutor" },
  { href: "/classes", title: "Free video lessons", body: "Short lessons from our own tutors in math, reading, and English. Watch whenever you want.", cta: "Watch videos" },
  { href: "/lgbtq", title: "LGBTQ+ youth", body: "Learn as yourself. Your name and pronouns respected, help here if you need it.", cta: "See support" },
  { href: "/join", title: "Become a tutor", body: "An hour a week changes things for a kid who's falling behind. We'll match you.", cta: "Sign up to tutor" },
];

const tools = [
  "Khan Academy", "Duolingo", "CommonLit", "PhET", "StoryWeaver",
  "BBC Learning English", "Project Gutenberg", "ReadTheory", "Desmos",
];

const steps = [
  { n: "1", t: "Tell us what you need", b: "Fill the short form. A first name, a grade, and a subject is enough to start." },
  { n: "2", t: "We match you with a tutor", b: "Someone who knows the subject and, wherever we can, speaks your language." },
  { n: "3", t: "Meet every week and improve", b: "One-on-one, every week. We keep track of how it is going so you can see it working." },
];

export default function Home() {
  return (
    <div>
      <section className="border-b border-border">
        <div className="mx-auto max-w-5xl px-5 py-20">
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight2 text-ink sm:text-5xl">
            Tutoring that reaches multilingual students.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-ink-soft">
            We run free tutoring, one-on-one and in the language that&apos;s easiest for each
            student, at 4 sites at peak. No cost, no catch.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/tutoring" className="btn-primary px-5 py-2.5 text-base">Get free tutoring</Link>
            <Link href="/impact" className="btn-ghost px-5 py-2.5 text-base">See our impact</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14">
        <div className="grid gap-4 sm:grid-cols-2">
          {paths.map((p) => (
            <Link key={p.href} href={p.href} className="card flex flex-col p-6 hover:border-brand">
              <h2 className="text-lg font-semibold text-ink">{p.title}</h2>
              <p className="mt-1.5 flex-1 text-sm text-ink-soft">{p.body}</p>
              <span className="mt-4 text-sm font-medium text-brand">{p.cta}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-14 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-ink">Learn English and math, free.</h2>
            <p className="mt-3 text-ink-soft">
              Grammar lessons in the style of Wren &amp; Martin, and math by age group following
              the NCERT syllabus, with a worked example for every topic. Read them right on the
              page, no account needed.
            </p>
            <Link href="/lessons" className="btn-primary mt-6 inline-flex px-5 py-2.5 text-base">
              Start learning
            </Link>
          </div>

          <div className="rounded-lg border border-border p-5">
            <p className="text-xs text-ink-faint">Grammar - Articles</p>
            <p className="mt-1 font-semibold text-ink">A, an, or the?</p>
            <p className="mt-2 text-sm text-ink-soft">
              Use <span className="font-medium text-ink">a</span> before a consonant sound and{" "}
              <span className="font-medium text-ink">an</span> before a vowel sound. Use{" "}
              <span className="font-medium text-ink">the</span> for something specific.
            </p>
            <ul className="mt-3 space-y-1 rounded-md bg-surface-2 p-3 text-sm text-ink">
              <li>an honest man (vowel sound)</li>
              <li>a university (yoo-sound)</li>
              <li>the sun is bright</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14">
        <h2 className="text-2xl font-bold text-ink">How it works</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.n}>
              <div className="text-sm font-semibold text-brand">Step {step.n}</div>
              <h3 className="mt-1 font-semibold text-ink">{step.t}</h3>
              <p className="mt-1.5 text-sm text-ink-soft">{step.b}</p>
            </div>
          ))}
        </div>
        <Link href="/tutoring" className="btn-primary mt-8 inline-flex px-5 py-2.5 text-base">
          Request a tutor
        </Link>
      </section>

      <section className="border-y border-border">
        <div className="mx-auto max-w-5xl px-5 py-8 text-sm text-ink-soft">
          <span className="font-medium text-ink">Free tools our tutors point students to: </span>
          {tools.join(", ")}.{" "}
          <Link href="/learn" className="text-brand hover:underline">See all free resources</Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14">
        <h2 className="text-2xl font-bold text-ink">Want to help out?</h2>
        <p className="mt-2 max-w-xl text-ink-soft">
          We&apos;re always looking for tutors and centers to partner with. An hour a week makes a
          difference.
        </p>
        <div className="mt-6 flex gap-3">
          <Link href="/join" className="btn-primary px-5 py-2.5 text-base">Sign up to tutor</Link>
          <Link href="/login" className="btn-ghost px-5 py-2.5 text-base">Tutor log in</Link>
        </div>
      </section>
    </div>
  );
}
