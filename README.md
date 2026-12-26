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
A static, dependency-free preview site is built from this plan.

| File | Purpose |
|---|---|
| `index.html` | Landing page, live editor demo, pricing, FAQ and dialogs |
| `styles.css` | Editorial layout, six slide themes, responsive rules and print styles |
| `script.js` | Outline review, deck generation, editing, undo, present mode and exports |
| `assets/` | Self-hosted fonts, three demo images, and PptxGenJS 4.0.1 (MIT) |

Run it locally with `python3 -m http.server 4173`, then open `http://127.0.0.1:4173`.

The demo runs fully in the browser. It has no account, AI service, database or payment system. The PowerPoint download is built in the browser with PptxGenJS. The PDF button uses the browser's print dialog. Font and library licences are in `assets/fonts/licenses/` and `assets/vendor/licenses/`.

The interface polish pass used [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Deployment

The site is deployed on **Cloudflare Pages**, connected to this repository:

| | |
|---|---|
| Live URL | https://lectern-48a.pages.dev |
| Cloudflare project | `lectern` (Workers & Pages dashboard) |
| Production branch | `main` — every push deploys automatically |
| Preview deploys | every other branch and pull request gets its own URL |
| Build command | none (static files are served from the repo root) |

No manual deploy step exists: push to `main` and Cloudflare builds and publishes. Pull requests get preview URLs, and Cloudflare comments them on the PR.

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
