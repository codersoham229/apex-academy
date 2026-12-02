# APEX ACADEMY — Coaching Institute Website

A modern, responsive coaching institute website for **APEX ACADEMY** (Mumbai), focused on **IIT-JEE (Main & Advanced), NEET-UG, MHT-CET, and Std. XI–XII Science (HSC & CBSE)**.

> **Concept Project by Smritora** — All student progress slots, sample faculty profiles, demo testimonials, study resources, and Mumbai centre contact details are illustrative placeholders ready to be replaced with verified institute data before live launch.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Icons & Fonts:** `lucide-react` + self-hosted `Plus Jakarta Sans`, `Inter`, and `JetBrains Mono` (`@fontsource`)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site locally.

## Production & Vercel Readiness

```bash
npm run lint
npm run build
npm run start
```

The project uses standard Next.js App Router conventions (`src/app`), self-hosted fonts, and local static assets under `public/images/`, requiring zero environment variables or custom server configuration for Vercel deployment.
