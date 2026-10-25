# SRI Speech & Hearing Clinic

![SRI Speech & Hearing Clinic logo](static/logo.png)

A welcoming, multilingual website for **SRI Speech & Hearing Clinic** in Ludhiana, Punjab. The site helps patients explore hearing and speech services, learn about the clinic, and make contact in English, Punjabi, or Hindi.

## Patient experience

- Language-aware pages at the root and `/{lang}` routes for English, Punjabi, and Hindi.
- Clinic information, services, and hearing-care articles.
- An interactive hearing-test experience intended for general awareness.
- Consultation/contact actions, including WhatsApp and location information.
- Responsive layouts and static pages suitable for GitHub Pages hosting.

> The online hearing test is informational and is not a clinical diagnosis. Patients should consult a qualified audiologist for assessment and treatment.

## Develop

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Useful project scripts:

```bash
npm run check    # Svelte and TypeScript diagnostics
npm run build    # Create the static production site
npm run preview  # Preview the built site locally
```

## Structure

- `src/routes/` contains the landing page, localized pages, blog, services, and hearing-test routes.
- `src/lib/` contains shared components and content data (`src/lib/blogData.ts`).
- `src/params/lang.ts` validates supported language route parameters.
- `static/` contains the clinic logo, favicon, and static metadata files.
- `.github/workflows/deploy.yml` builds and publishes the site.

Keep translations aligned across all three supported languages when changing patient-facing content. Check the language switcher and direct localized URLs after route changes.

## Deployment

The project is configured for static hosting through SvelteKit’s adapter and GitHub Actions. Run `npm run build` before changing deployment configuration, and keep the canonical domain (`CNAME`) and generated sitemap aligned with the published site.
