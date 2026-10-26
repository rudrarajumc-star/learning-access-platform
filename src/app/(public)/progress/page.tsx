import Progress from "./Progress";

export const metadata = {
  title: "My Progress",
  description: "Track how far you've gotten across English, math, science, social studies, and coding - and earn a certificate.",
};

export default function ProgressPage() {
  return (
    <div>
      <section className="border-b border-border">
        <div className="mx-auto max-w-5xl px-5 py-12">
          <h1 className="mt-2 text-3xl font-bold tracking-tight2 text-ink sm:text-4xl">
            Your learning, <span className="text-brand">all in one place</span>.
          </h1>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-5 py-10">
        <Progress />
      </section>
    </div>
  );
}
