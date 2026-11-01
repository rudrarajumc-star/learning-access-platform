# Learning Access Initiative

Free tutoring for multilingual students who can't get help anywhere else. This repo is the
website families use to sign up, the lessons students work through, and a staff dashboard
for tracking sessions.

It started as a spreadsheet of every kid I tutored. It got messy fast.

**Reach so far:** 440 students signed up, 348 attended, 1,660+ sessions, 2,945 tutor hours,
6,400+ student hours, at peak 4 sites, with most students in Hyderabad.

## What's here

- Tutor request, volunteer, and contact forms that email me.
- A videos page for lessons from our tutors.
- In-app lessons in English grammar (Wren & Martin style), math, science, social studies,
  and coding, with worked examples, quizzes, progress tracking, and printable certificates.
- A resource list of free places to learn, and an LGBTQ+ support page with helplines for
  India and abroad.
- An Impact page with our numbers and what families have said.
- A staff area behind a shared access code: student profiles by anonymous code, session
  logging, weak topics, CSV export, and visitor analytics. It runs on demo data for now. Our
  real records are still kept separately.

## Built with

Next.js 15, TypeScript, Tailwind CSS, and Recharts, hosted on Vercel. Form emails go through
Resend. Visitor analytics are stored in Redis once deployed, or in a local file in development.
`supabase/schema.sql` is the Postgres schema I plan to move the staff data onto.

## Running it

```bash
npm install
npm run dev
```

Copy `.env.local.example` to `.env.local` and fill in what you need. Everything works without it.
