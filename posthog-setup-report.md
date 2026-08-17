# PostHog post-wizard report

The wizard has completed a PostHog integration for this Next.js 16 App Router project (DevEvent — a developer events listing platform). The following changes were made:

- **`instrumentation-client.ts`** (new) — Initialises PostHog client-side using the `instrumentation-client.ts` pattern (required for Next.js 15.3+). Reads the project token from `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` and routes all events through a `/ingest` reverse proxy to avoid ad blockers. Fails loudly in development if the env var is missing.
- **`next.config.ts`** — Added `rewrites()` to proxy `/ingest/static/:path*`, `/ingest/array/:path*`, and `/ingest/:path*` to PostHog's US asset and ingestion endpoints. Also set `skipTrailingSlashRedirect: true` as required by PostHog.
- **`components/ExploreBtn.tsx`** — Imported `posthog-js` and added a `posthog.capture('explore_events_clicked')` call inside the existing click handler.
- **`components/EventCard.tsx`** — Converted to a client component (`'use client'`) and added a `posthog.capture('event_card_clicked', { ... })` call with contextual properties (title, slug, location, date) on the link click handler.
- **`.env.local`** (new) — Created with `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` and `NEXT_PUBLIC_POSTHOG_HOST` set to your PostHog project credentials.
- **`posthog-js`** and **`posthog-node`** installed via `npm add`.

| Event name | Description | File |
|---|---|---|
| `explore_events_clicked` | User clicks the Explore Events CTA button on the home page to scroll to the events listing. | `components/ExploreBtn.tsx` |
| `event_card_clicked` | User clicks on an event card to navigate to the event detail page. | `components/EventCard.tsx` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

- [Analytics basics (wizard) — Dashboard](https://us.posthog.com/project/525328/dashboard/1894675)
- [Explore Events clicks (wizard)](https://us.posthog.com/project/525328/insights/snWEAi0L) — Daily trend of CTA button clicks
- [Event card clicks by location (wizard)](https://us.posthog.com/project/525328/insights/NkQSzELz) — Clicks on event cards broken down by event location
- [Discovery funnel (wizard)](https://us.posthog.com/project/525328/insights/p0Hk2yWo) — Conversion from Explore Events click → event card click

## Verify before merging

- [ ] Run a full production build (the wizard only verified the files it touched) and fix any lint or type errors introduced by the generated code.
- [ ] Run the test suite — call sites that were rewritten or instrumented may need updated mocks or fixtures.
- [ ] Add `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` and `NEXT_PUBLIC_POSTHOG_HOST` to `.env.example` and any team onboarding scripts so collaborators know what to set.
- [ ] Wire source-map upload (`posthog-cli sourcemap` or your bundler's upload step) into CI so production stack traces de-minify.

### Agent skill

We've left an agent skill folder in your project at `.claude/skills/integration-nextjs-app-router/`. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.
