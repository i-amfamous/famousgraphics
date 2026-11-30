# FAMOUS GRAPHICS

A complete, database-driven graphic design portfolio and content management system. The public site is a dark-luxury portfolio for browsing design work and contacting the studio on WhatsApp; `/admin` is a protected dashboard for uploading, editing, featuring and publishing projects without touching code.

## What is included

### Public website

- Homepage with editable hero copy, featured carousel, latest creations, popular projects, categories, services, about and contact sections.
- Featured carousel loaded from the database: autoplay, arrows, indicators and touch gestures.
- Portfolio browser with title search, category and tag filters, newest/oldest sorting and "load more" pagination.
- Project detail pages with gallery, tags, view counter, related projects and a WhatsApp "Request Similar Design" link.
- Category pages and dedicated About, Contact and Terms & Conditions pages, including the 60% upfront payment and no-refund policies.
- WhatsApp links and social links are generated from settings in the database - no hardcoded phone number in components.
- Fully responsive navigation, grids, galleries and forms.

### Admin dashboard

- Password login with scrypt-hashed credentials and opaque, hashed, database-backed session cookies (7 days).
- Protected routes; unauthenticated visitors are redirected to `/admin/login` and protected APIs return `401`.
- Dashboard statistics and recent projects.
- Project upload/editor with drag-and-drop multi-image uploads, live upload progress, previews, reordering, image removal, tags, category, featured toggle and draft/publish status.
- Project management table with search, filters, publish/unpublish, feature toggle, edit and confirmed deletion.
- Category manager with counts and safe deletion (projects become uncategorized).
- Website settings for brand name, logo, hero copy, contact details, social links and WhatsApp number.

### Image pipeline

Every uploaded image is validated (MIME type, extension, size, real format and dimensions), then Sharp produces:

- a high-resolution WebP display image (max 2600px),
- a 1200px WebP preview,
- a 640px WebP thumbnail,
- a tiny base64 blur placeholder.

Metadata (original filename, URLs, format, size, dimensions and order) is stored in the database; no image bytes are stored in SQLite/JSON. Files are served with long-lived immutable cache headers.

## Technology

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Lucide icons
- Drizzle ORM with libSQL - local SQLite file by default, [Turso](https://turso.tech) URL in production
- Sharp for image processing; local filesystem or Supabase Storage for processed files
- Custom session auth with `node:crypto` scrypt and hashed session tokens

The local-first setup runs with zero external services. Swapping `DATABASE_URL` and `STORAGE_DRIVER` makes it cloud-ready without changing application code.

## Quick start

Requirements: Node.js 20+ and npm.

```bash
npm install
cp .env.example .env
# edit .env - at minimum set ADMIN_EMAIL and ADMIN_PASSWORD
npm run setup
npm run dev
```

Open <http://localhost:3000> for the public site and <http://localhost:3000/admin> for the dashboard.

`npm run setup` creates the tables, the first administrator, default settings, the ten default categories, the optimized brand logo/favicon and twelve sample design projects (ten published, two drafts). It is safe to re-run: existing admin credentials, settings and projects are preserved.

**Before going live:** set your real WhatsApp number in `/admin/settings` (or `WHATSAPP_NUMBER` before the first seed). The sample number in `.env.example` is only for demonstration.

## Environment variables

| Variable | Purpose | Default |
| --- | --- | --- |
| `DATABASE_URL` | `file:./data/famousgraphics.db` locally, or `libsql://…turso.io` in production | local SQLite file |
| `DATABASE_AUTH_TOKEN` | Turso auth token, required for remote libSQL | empty |
| `STORAGE_DRIVER` | `local` or `supabase` | `local` |
| `STORAGE_LOCAL_DIR` | Local upload directory | `storage/uploads` |
| `SUPABASE_URL` | Supabase project URL (Supabase driver) | empty |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only storage key (Supabase driver) | empty |
| `SUPABASE_BUCKET` | Public storage bucket name | `famous-graphics` |
| `ADMIN_EMAIL` | First administrator, used only on first seed | `admin@famousgraphics.example` |
| `ADMIN_PASSWORD` | First administrator password, used only on first seed | sample password |
| `WHATSAPP_NUMBER` | Initial WhatsApp number with country code | empty |
| `SITE_EMAIL` | Initial public contact email | `hello@famousgraphics.example` |
| `NEXT_PUBLIC_SITE_URL` | Canonical/metadata base URL | `http://localhost:3000` |

Session cookies are random opaque tokens stored as SHA-256 hashes in the database. No JWT signing secret is required. Never expose `SUPABASE_SERVICE_ROLE_KEY` or `DATABASE_AUTH_TOKEN` to the browser.

## Local development commands

```bash
npm run dev        # development server
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # TypeScript check
npm run db:push    # apply schema changes to the configured database
npm run db:seed    # initialize database + sample content (same as setup)
```

`npm run setup` creates the schema itself, so `db:push` is only needed after changing `src/lib/db/schema.ts` on an existing database.

## Cloud deployment

1. Create a Turso database and set `DATABASE_URL` (`libsql://…`) and `DATABASE_AUTH_TOKEN`.
2. Create a Supabase Storage bucket (`famous-graphics` by default) and make it public. Set `STORAGE_DRIVER=supabase`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` and `SUPABASE_BUCKET`.
3. Set `NEXT_PUBLIC_SITE_URL` to the deployed origin and choose strong `ADMIN_EMAIL`/`ADMIN_PASSWORD`.
4. Run `npm run setup` once with those environment variables to create the schema and first administrator, then deploy. (Alternatively run `npm run db:push` followed by the seed.)
5. Deploy to Vercel with the same environment variables. The production build is generated with `npm run build`.

Do not deploy with `DATABASE_URL=file:…`: serverless filesystems are ephemeral. Do not use the local storage driver in production for the same reason.

Because all public reads filter `status = published` in the server-side queries and every admin mutation checks the session in the route handler, row-level access is enforced by the application even when the database is shared.

## Verification checklist

The following workflow was exercised end to end during development:

1. Unauthenticated `/admin` redirects to login; protected APIs return `401`.
2. Login succeeds and the dashboard loads.
3. Image upload validates, optimizes and stores WebP variants.
4. Project creation publishes to the public API and portfolio.
5. Featured projects appear in the homepage carousel.
6. Search, category, tag, sorting and pagination return correct results.
7. Project detail pages render and generate WhatsApp inquiry links from settings.
8. Category and settings edits propagate to the public site.
9. Project and category deletions clean up references, with confirmation dialogs.
10. `npm run typecheck` and `npm run build` pass.

## Project structure

```text
src/app/(site)/        public routes
src/app/admin/         login + protected panel routes
src/app/api/           public and authenticated JSON APIs, media streaming
src/components/site/   public UI components
src/components/admin/  dashboard UI components
src/lib/db/            Drizzle schema and client
src/lib/               queries, auth, settings, storage, image processing, validation
scripts/seed.ts        schema bootstrap, admin/settings/sample content, logo processing
```
