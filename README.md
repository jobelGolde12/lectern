# Lectern: implementation plan

"Lectern" is a working codename. Trademark and domain availability have **not** been checked.

**Status:** plan only for the application. No application code, accounts or infrastructure have been created. A static preview website now sits beside this plan (see below).
**Repository audit:** no existing codebase was available when this was written (26 Dec 2026), so this is a greenfield plan. If you have a repository, run Phase 0 in [39](39-development-phases.md) before anything else.

## How to use this plan
1. Read 00, 01 and 05.
2. Work through [39-development-phases.md](39-development-phases.md) in order.
3. For each phase, open the matching file in `checklists/` and tick items only when their tests pass.
4. When a decision changes, edit the owning document. Each fact has one home.

## Preview website
A preview site is built from this plan. It is now a Next.js 16 project (App Router, React 19, TypeScript) with the same design, theme, content, layout and demo behaviour as before.

| File or folder | Purpose |
|---|---|
| `app/layout.tsx` | Metadata, font preloads and the root layout |
| `app/page.tsx` | Landing page and structured data (JSON-LD) |
| `app/dashboard/page.tsx` | Dashboard at `/dashboard`: topic box, outline, editor, present and export |
| `app/globals.css` | Editorial layout, six slide themes, responsive rules and print styles |
| `components/` | Page sections, editor demo, dialogs and the deck state hook. `Hero` shows the `EditorDemo` preview and links to `/dashboard`; `DashboardShell` hosts `Composer` (topic to outline to slides) and `EditorDemo` |
| `lib/deck.ts` | Deck types, themes, layouts, presets and text rewrite rules |
| `lib/api.ts` | Optional REST API client for outlines (`NEXT_PUBLIC_API_URL`) |
| `public/assets/` | Self-hosted fonts, three demo images |

Run it locally:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. A production build runs with `npm run build` and `npm start`.

The demo runs fully in the browser. It has no account, database or payment system. The PowerPoint download is built in the browser with PptxGenJS 4.0.1 (MIT, installed from npm). The PDF button uses the browser's print dialog. Font licences are in `public/assets/fonts/licenses/`.

## AI

The outline and slide content can come from AI through OpenRouter. The browser calls the local route `POST /api/ai`. That route runs on the server and reads `OPENROUTER_API_KEY` from the environment. The key never goes to the browser.

Set these variables in `.env` (not committed):

| Name | Required | Purpose |
|---|---|---|
| `OPENROUTER_API_KEY` | Yes, for AI | OpenRouter API key |
| `OPENROUTER_MODEL` | No | OpenRouter model id. Default: `openai/gpt-4o-mini` |

When the key is missing or the AI call fails, the dialog uses the local preset content and the optional REST API as before.

## Backend REST API

The backend is a separate project outside this folder: `../lectern-api`. It runs as an Express 5 service locally and as a Cloudflare Worker in production, and it keeps decks in a Durable Object.

Live API: **https://lectern-api.jobelgolde43.workers.dev**

```bash
cd ../lectern-api
npm install
npm run dev
```

It listens on `http://localhost:4000` and exposes health, catalog, outline and deck endpoints. See `../lectern-api/README.md` for the endpoint table.

The site calls the API only when `NEXT_PUBLIC_API_URL` is set. With it set, a new topic is sent to `POST /api/outlines` and the returned slide titles fill the outline dialog. If the request fails, the local outline is used. Without the variable the site runs preview-only and the copy still promises that nothing is uploaded.

```bash
NEXT_PUBLIC_API_URL=http://localhost:4000 npm run dev
```

Set the same variable on the host (for Vercel: `vercel env add NEXT_PUBLIC_API_URL production`) and redeploy, because Next.js writes it into the client bundle at build time. The Vercel project already has it set to the live API URL above.

## Project structure

```
Lectern/                 Next.js website (this folder)
  app/                   Layout, page, global CSS, icon
  components/            React components and the deck state hook
  lib/deck.ts            Deck data and rules
  public/assets/         Fonts, images
lectern-api/             REST API (outside this project)
  src/                   Express app, routes, data, schemas, store
  test/                  Node test suite
```

The interface polish pass used [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Deployment

The Next.js site is live on **Vercel** as a new project `lectern`:

- Site: https://lectern-bay.vercel.app
- API: https://lectern-api.jobelgolde43.workers.dev
- Deploy the site with `vercel deploy --prod --yes --name lectern`.
- Deploy the API with `cd ../lectern-api && npx wrangler deploy`.

| | |
|---|---|
| Build command | `npm run build` (Vercel detects Next.js) |
| Output | Next.js default |
| Node version | 22 |

The old static project and https://lectern-48a.pages.dev still serve the previous version. The REST API is deployed separately from `../lectern-api`; it keeps data in memory, so it needs a host that keeps one process running.

## Confidence labels
- **Verified**: read from the vendor's or a named source's page in December 2026.
- **Assumption**: an estimate or recollection. Confirm it in Phase 0 before relying on it.

## Index
| # | Document | Owns |
|---|---|---|
|00|[Overview](00-overview.md)|Vision, identity, MVP/V1/V2|
|01|[Requirements](01-product-requirements.md)|Features, configuration, errors|
|02|[User flows](02-user-flows.md)|Journeys and failure paths|
|03|[Information architecture](03-information-architecture.md)|Routes and navigation|
|04|[UI/UX system](04-ui-ux-system.md)|Design references, tokens, editor layout|
|05|[Technical architecture](05-technical-architecture.md)|Diagram, technology decisions|
|06|[Frontend](06-frontend-architecture.md)|Client state, autosave|
|07|[Backend](07-backend-architecture.md)|Services, jobs|
|08|[Database](08-database-architecture.md)|Schema, ERD, versions|
|09|[AI](09-ai-architecture.md)|Providers, prompts, injection defence|
|10|[Presentation engine](10-presentation-engine.md)|Schema, layout, quality checks|
|11|[PPTX](11-pptx-generation.md)|PowerPoint output|
|12|[Images](12-image-system.md)|Providers, licences, attribution|
|13|[Templates](13-template-system.md)|Layouts and themes|
|14|[Export](14-export-system.md)|PDF, share, export jobs|
|15|[Authentication](15-authentication.md)|Accounts and sessions|
|16|[Security](16-security.md)|Threat model, uploads, URLs|
|17|[Rate limiting](17-rate-limiting.md)|Limits and quotas|
|18|[Abuse prevention](18-abuse-prevention.md)|Bots and misuse|
|19|[Monetization](19-monetization.md)|Plans, payments|
|20|[Ads](20-ad-system.md)|Placement and consent|
|21|[Free vs paid](21-free-vs-paid.md)|Entitlements|
|22|[Scaling](22-scaling.md)|100 to 100,000 users|
|23|[Performance](23-performance.md)|Budgets|
|24|[Caching](24-caching.md)|Keys and invalidation|
|25|[Storage](25-storage.md)|Objects and retention|
|26|[Observability](26-observability.md)|Logs, traces, alerts|
|27|[Analytics](27-analytics.md)|Events|
|28|[SEO](28-seo.md)|Public site|
|29|[Accessibility](29-accessibility.md)|WCAG 2.2 AA|
|30|[Testing](30-testing.md)|Unit to load|
|31|[Deployment](31-deployment.md)|Environments, CI/CD, docs|
|32|[Cost control](32-cost-control.md)|Cost model and break-even|
|33|[Disaster recovery](33-disaster-recovery.md)|Backups and restore|
|34|[Legal](34-legal-and-compliance.md)|Policies and privacy|
|35|[Admin](35-admin-dashboard.md)|Internal console|
|36|[API](36-api-design.md)|Endpoint map|
|37|[Folders](37-folder-structure.md)|Repository layout|
|38|[Dependencies](38-dependencies.md)|Packages|
|39|[Phases](39-development-phases.md)|Build order|
|40|[Launch](40-launch-checklist.md)|Go-live gate|

Design direction mockup: [design/editor-direction.html](design/editor-direction.html)
