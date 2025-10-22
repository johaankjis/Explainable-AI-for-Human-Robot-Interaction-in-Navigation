# NaviXplain: Explainable AI for Human-Robot Navigation

NaviXplain is a Next.js 15 research dashboard that showcases an explainable AI
workflow for human-robot shared navigation. The experience combines multi-agent
simulation metrics, SHAP interpretability insights, and research milestones to
communicate the end-to-end system that powers trustworthy robotic navigation.

## Features

- **Executive summary:** The hero and header components introduce the NaviXplain
  project branding and research context, including quick access to the paper and
  source code. [`app/page.tsx`](app/page.tsx), [`components/header.tsx`](components/header.tsx),
  [`components/hero-section.tsx`](components/hero-section.tsx)
- **Performance metrics:** KPI cards highlight gains in path efficiency,
  collision reduction, trust, and research impact using reusable UI card
  primitives. [`components/metrics-grid.tsx`](components/metrics-grid.tsx)
- **Interactive simulation visuals:** Tabbed line and area charts compare
  baseline and imitation-learning policies across environments using Recharts
  visualizations. [`components/simulation-visualization.tsx`](components/simulation-visualization.tsx)
- **Explainability analysis:** SHAP feature attribution plots and narrative
  insights surface why the robot behaves the way it does. [`components/explainability-section.tsx`](components/explainability-section.tsx)
- **Research narrative:** Timeline and architecture cards describe the research
  schedule, system layers, and long-term impact areas. [`components/milestones-timeline.tsx`](components/milestones-timeline.tsx),
  [`components/architecture-section.tsx`](components/architecture-section.tsx),
  [`components/research-impact.tsx`](components/research-impact.tsx)
- **Design system foundation:** The project ships with a comprehensive set of
  shadcn/ui-derived components, Tailwind CSS theme tokens, and Lucide icons for
  rapid UI iteration. [`components/ui`](components/ui), [`app/globals.css`](app/globals.css),
  [`components.json`](components.json)

## Tech stack

- [Next.js 15](https://nextjs.org/) with the App Router and Vercel Analytics
  enabled by default. [`app/layout.tsx`](app/layout.tsx)
- [React 19](https://react.dev/) with TypeScript typings configured in
  `tsconfig.json`.
- [Tailwind CSS v4](https://tailwindcss.com/) and `tw-animate-css` for utility
  styles and motion primitives. [`app/globals.css`](app/globals.css), [`postcss.config.mjs`](postcss.config.mjs)
- [shadcn/ui](https://ui.shadcn.com/) component registry with Lucide icons.
  [`components.json`](components.json)
- [Recharts](https://recharts.org/) for data visualization in simulation and
  explainability sections. [`components/simulation-visualization.tsx`](components/simulation-visualization.tsx),
  [`components/explainability-section.tsx`](components/explainability-section.tsx)

## Getting started

1. **Install dependencies** (the project uses `pnpm`):

   ```bash
   pnpm install
   ```

2. **Start the development server**:

   ```bash
   pnpm dev
   ```

   The app runs at `http://localhost:3000` with hot-module reloading.

3. **Run linting** to enforce code quality:

   ```bash
   pnpm lint
   ```

4. **Create a production build**:

   ```bash
   pnpm build
   pnpm start
   ```

## Project structure

```text
app/                    # App Router entrypoint, global styles, metadata
components/             # Feature sections and reusable UI primitives
hooks/                  # Custom React hooks (mobile detection, toasts, etc.)
lib/                    # Shared utilities (e.g., Tailwind class merger)
public/                 # Static assets served by Next.js
styles/                 # Additional global styling resources
```

## Theming and customization

- Global design tokens live in `app/globals.css`, defining light/dark palettes,
  chart colors, and radius scales that power Tailwind's CSS variables.
- The shadcn/ui registry (`components.json`) aliases `@/components`, `@/lib`,
  and `@/hooks` for ergonomic imports and keeps the component catalog
  synchronized.
- `lib/utils.ts` exports the `cn` helper to merge Tailwind classes when building
  custom components.

## Deployment

The project targets the Vercel platform by default. Analytics are wired via the
`@vercel/analytics` package, and the Next.js configuration ships with optimized
image defaults suitable for static exports. [`app/layout.tsx`](app/layout.tsx),
[`next.config.mjs`](next.config.mjs)

To deploy manually, run `pnpm build` and host the output with `pnpm start`, or
connect the repository to Vercel for zero-config continuous deployment.
