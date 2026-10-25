# Learning Access Initiative

Free tutoring, video lessons, and a full self-study curriculum for multilingual students who
can't get help anywhere else. This is the whole thing: the public website families use to sign
up, the in-app lessons students learn from, and the private platform our tutors use to track who
we're helping and whether it's actually working.

It started as a spreadsheet of every kid I tutored. It got messy fast. This is what it turned
into once I wanted to answer one question honestly: is this helping?

**Reach so far:** 440 students signed up, 348 attended, 1,660+ sessions, 2,945 tutor hours,
6,400+ student hours, across 4 towns, most of them in Hyderabad.

## What's inside

**For students and families (public)**
- **Request a tutor**, free, in the language spoken at home, plus a **Videos** page of lessons from our tutors.
- **Lessons** you can work through in the browser across five subjects: English grammar
  (Wren & Martin style), and NCERT-aligned math, science, social studies, and beginner coding
  by age group. Every topic has a worked example and practice, English and coding lessons end
  with an **auto-graded quiz**, and a **My Progress** dashboard tracks completion with rings and
  a printable certificate when you finish a subject.
- **Learn** hub linking 20+ vetted free resources, **LGBTQ+ support** with real helplines
  (India and international), plus Mission, Impact, FAQ, and Contact pages.

**For staff (behind a login)**
- Dashboard, student profiles, session logging, weak-topic tracking, research charts, and
  one-click CSV export. Students are tracked by anonymous codes, never names.
- A **site analytics** dashboard powered by its own first-party tracker: visitors, page views,
  average visit length, traffic sources, devices, top countries, a live activity feed, and a
  visit-to-tutor-request funnel. No cookies for tracking, no third-party scripts, and no names,
  emails, or IP addresses are ever stored. Do Not Track is honored. Needs a Redis database (add
  one from Vercel's Storage tab) to actually keep data once deployed; runs on a local file with
  zero setup while developing.

**Under the hood**
- Fully responsive with a real mobile menu, keyboard-accessible (skip link, focus rings),
  custom 404 and error pages, per-page SEO with a dynamic Open Graph image, a web manifest,
  `FAQPage` and `EducationalOrganization` structured data, security headers, and motion that
  respects `prefers-reduced-motion`.

## Built with

Next.js 15 (App Router), TypeScript, Tailwind CSS, and Recharts. Progress is stored client-side;
the seeded data layer is written to swap cleanly for Supabase (Postgres + Auth) in production.

