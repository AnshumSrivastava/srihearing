# SRI Speech & Hearing Clinic

The SRI Clinic website presents speech and hearing services, clinic information, patient resources, and contact options for the Ludhiana, Punjab practice. It supports English, Punjabi, and Hindi routes and includes an interactive hearing-awareness self-test.

## Patient-facing sections

- Localized home pages and language selection.
- Clinic services, hearing-care articles, and article detail pages.
- Contact and consultation information with location and WhatsApp links.
- Browser-based tone-response hearing self-test.
- Responsive SvelteKit pages and static deployment output.

The hearing test is for general awareness only. It is not a diagnostic audiogram or a substitute for evaluation by a qualified hearing-care professional.

## Technology and local development

Built with SvelteKit, Svelte, TypeScript, and Vite. Requires Node.js and npm. From this directory:

```sh
npm install
npm run dev
```

Use `npm run check` for Svelte/TypeScript diagnostics, `npm run build` to generate the static site, and `npm run preview` to preview the build locally.

## Project structure

- `src/routes/[[lang=lang]]/` — localized home, services, blog, and hearing-test routes.
- `src/params/lang.ts` — supported language route matcher.
- `src/lib/blogData.ts` — multilingual article content.
- `static/` — clinic logo, images, and other public assets.
- `CNAME` and the GitHub Actions workflow — domain and static hosting configuration.

Keep language variants aligned when editing content. Verify contact details, language links, and the generated sitemap before publishing updates.
