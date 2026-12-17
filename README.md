# Company Website (`devnavSoft` — Environment-Driven Brand)

A Next.js App Router, TypeScript, Tailwind CSS website built for an emerging software engineering, applied AI, IoT, proprietary product R&D, and technical education company.

All brand identity elements—company name, short name, tagline, site URL, contact details, social links, and indexing flags—are driven centrally via environment variables so updating the brand requires only environment configuration updates and a rebuild.

---

## Tech Stack

- **Framework:** Next.js App Router (`16.x`), React (`19.x`), TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + centralized CSS variables (`src/app/globals.css`)
- **Icons & Motion:** `lucide-react`, `motion/react` (reduced-motion aware)
- **Forms & Validation:** `react-hook-form`, `@hookform/resolvers`, `zod`
- **Testing & Tooling:** Vitest, Playwright, ESLint, Prettier, `pnpm`

---

## Local Installation & Development

```bash
# Install dependencies
pnpm install

# Copy environment template
cp .env.example .env.local

# Start local development server
pnpm dev
```

Open `http://localhost:3000`.

### Useful Commands

```bash
pnpm lint          # Run ESLint
pnpm typecheck     # Run TypeScript strict type checking
pnpm test          # Run unit & integration tests (Vitest)
pnpm test:e2e      # Run Playwright end-to-end tests
pnpm build         # Create production build
pnpm start         # Run production server locally
```

---

## Environment Configuration

Copy `.env.example` to `.env.local` (or configure in your hosting dashboard):

| Variable                           | Description                                  | Default                          |
| :--------------------------------- | :------------------------------------------- | :------------------------------- |
| `NEXT_PUBLIC_COMPANY_NAME`         | Full company name across SEO, legal, and UI  | `devnavSoft`                     |
| `NEXT_PUBLIC_COMPANY_SHORT_NAME`   | Header/footer wordmark label                 | `devnavSoft`                     |
| `NEXT_PUBLIC_COMPANY_TAGLINE`      | Brand tagline                                | `Engineering Ideas into Reality` |
| `NEXT_PUBLIC_SITE_URL`             | Canonical production URL (`https://...`)     | _(empty — disables canonicals)_  |
| `NEXT_PUBLIC_COMPANY_EMAIL`        | Public contact email (hidden when empty)     | _(empty)_                        |
| `NEXT_PUBLIC_COMPANY_PHONE`        | Public phone number (hidden when empty)      | _(empty)_                        |
| `NEXT_PUBLIC_COMPANY_WHATSAPP`     | WhatsApp contact (hidden when empty)         | _(empty)_                        |
| `NEXT_PUBLIC_COMPANY_LOCATION`     | City/region label (hidden when empty)        | _(empty)_                        |
| `NEXT_PUBLIC_COMPANY_ADDRESS`      | Street address (hidden when empty)           | _(empty)_                        |
| `NEXT_PUBLIC_LINKEDIN_URL`         | LinkedIn profile URL (hidden when empty)     | _(empty)_                        |
| `NEXT_PUBLIC_GITHUB_URL`           | GitHub profile URL (hidden when empty)       | _(empty)_                        |
| `NEXT_PUBLIC_INSTAGRAM_URL`        | Instagram profile URL (hidden when empty)    | _(empty)_                        |
| `NEXT_PUBLIC_FACEBOOK_URL`         | Facebook page URL (hidden when empty)        | _(empty)_                        |
| `NEXT_PUBLIC_X_URL`                | X/Twitter URL (hidden when empty)            | _(empty)_                        |
| `NEXT_PUBLIC_SITE_INDEXABLE`       | Enables search indexing (`true` / `false`)   | `false`                          |
| `NEXT_PUBLIC_CONTACT_FORM_ENABLED` | Enables form UI (`true` / `false`)           | `false`                          |
| `NEXT_PUBLIC_ANALYTICS_ENABLED`    | Reserved analytics toggle (`true` / `false`) | `false`                          |

### Server-Only Email Delivery Variables

Keep these strictly server-side (never prefix with `NEXT_PUBLIC_`):

- `EMAIL_PROVIDER`: `"resend"` or `"webhook"`
- `RESEND_API_KEY`: API key when using Resend
- `CONTACT_FROM_EMAIL`: Verified sender address (e.g. `noreply@yourdomain.com`)
- `CONTACT_TO_EMAIL`: Recipient inbox for enquiries
- `CONTACT_WEBHOOK_URL`: Target webhook URL when using `"webhook"` provider

---

## How to Customize & Maintain

### Updating the Company Name

1. Set `NEXT_PUBLIC_COMPANY_NAME`, `NEXT_PUBLIC_COMPANY_SHORT_NAME`, and `NEXT_PUBLIC_COMPANY_TAGLINE` in `.env.local` or your hosting environment.
2. Rebuild (`pnpm build`) and restart/redeploy. All headers, footers, metadata, Open Graph images, JSON-LD schemas, and legal drafts update automatically.

### Updating Brand Colours

Edit CSS variables in `src/app/globals.css` (`--color-bg-canvas`, `--color-text-primary`, `--color-accent-primary`, `--color-accent-cobalt`, `--color-accent-amber`). See `docs/design-system.md`.

### Updating the Logo

Replace `public/brand/devnavsoft-logo.png` and `public/brand/devnavsoft-mark.png` (or update `src/components/layout/brand-wordmark.tsx`) if the brand mark changes. When `NEXT_PUBLIC_COMPANY_NAME` / `NEXT_PUBLIC_COMPANY_SHORT_NAME` is changed to another brand, `BrandWordmark` automatically falls back to a dynamic text wordmark.

### Adding Services, Products, or Articles

- **Services:** Edit `src/data/services.ts` and `src/config/navigation.config.ts`.
- **Technologies:** Toggle `approved: true` or add entries in `src/data/technologies.ts`.
- **Proprietary Products:** Add approved products in `src/data/products.ts` with `published: true` only after founder approval. Keep confidential concepts private (`published: false`, details in `docs/`).
- **Insights Articles:** Add articles to `src/content/insights/index.ts` and set `published: true` when ready to publish. Drafts (`published: false`) are excluded from routes and `sitemap.xml`.

---

## Hosting & Deployment Readiness

### Important Commercial Hosting Note

Before deploying a commercial company website on a free tier, verify the provider's commercial-use terms:

- **Vercel Hobby** is restricted to personal/non-commercial projects; commercial company websites require **Vercel Pro** (or another commercially permitted host).
- **Cloudflare Workers/Pages** (via `@opennextjs/cloudflare`) and standard containerized Node hosting (Docker on a VPS/Cloud Run/Fly.io/Railway) permit commercial websites on low-cost plans.

### Deployment Steps

1. Choose a commercially permitted hosting platform and connect the repository.
2. Configure environment variables (`NEXT_PUBLIC_COMPANY_NAME`, `NEXT_PUBLIC_SITE_URL`, email provider credentials, etc.).
3. Verify the staging preview with `NEXT_PUBLIC_SITE_INDEXABLE=false`.
4. Connect your custom domain and configure DNS/HTTPS.
5. Finalize `/privacy-policy` and `/terms-and-conditions` legal details with founder approval.
6. Set `NEXT_PUBLIC_SITE_INDEXABLE=true` and `NEXT_PUBLIC_CONTACT_FORM_ENABLED=true` (once `EMAIL_PROVIDER` is configured) and trigger a production rebuild.
7. Submit `${NEXT_PUBLIC_SITE_URL}/sitemap.xml` in Google Search Console.
8. Enable privacy-conscious analytics only after legal policy updates are approved.

---

## Pending Business Information Before Launch

- Finalized official company name & registered legal entity details
- Official logo asset (optional replacement for text wordmark)
- Production domain (`NEXT_PUBLIC_SITE_URL`)
- Official company email, phone, WhatsApp, and location/address
- Official social media profile URLs
- Configured email provider (`EMAIL_PROVIDER` + `RESEND_API_KEY` or webhook)
- Legal review & approval of Privacy Policy and Terms & Conditions
- Founder approval before publishing any proprietary products or technical articles
