import { SITE_STATS, shown } from "@/lib/siteStats";

export const metadata = {
  title: "Impact",
  description: "Our reach so far - students, sessions delivered, student hours, and attendance.",
};

export default function ImpactPage() {
  const stats = [
    { value: `~${shown.signedUp.toLocaleString()}`, label: "Students signed up" },
    { value: `~${shown.sessions.toLocaleString()}`, label: "Sessions delivered" },
    { value: `${shown.studentHours.toLocaleString()}+`, label: "Student hours" },
    { value: `${shown.attendance}%`, label: "Attendance rate" },
  ];

  return (
    <div className="mx-auto max-w-5xl px-5 py-20">
      <div className="text-xs font-semibold uppercase tracking-wider text-brand">Impact</div>
      <h1 className="mt-2 text-3xl font-bold text-ink">Our reach so far.</h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-soft">
        Free tutoring, in students&apos; own languages, across {SITE_STATS.towns} towns - with most
        of our students in Hyderabad.
      </p>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="card p-6 text-center">
            <div className="text-3xl font-bold text-brand">{s.value}</div>
            <div className="mt-1 text-sm text-ink-soft">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
