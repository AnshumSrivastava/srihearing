import { posts } from '$lib/blogData';

export const prerender = true;

export const GET = () => {
  const domain = 'https://www.srihearing.in';
  const langs = ['en', 'pa', 'hi'] as const;
  const buildDate = new Date().toISOString().split('T')[0];

  const staticPaths = [
    '',
    '/services',
    '/catalogue',
    '/blog',
    '/hearing-test',
    '/hearing-aids-ludhiana',
    '/speech-therapy-ludhiana',
    '/audiometry-test-ludhiana',
    '/privacy-policy'
  ];

  const urls: { loc: string; lastmod: string; priority: string; alternates: { lang: string; href: string }[] }[] = [];

  const getPath = (basePath: string, lang: 'en' | 'pa' | 'hi') => {
    if (lang === 'en') return basePath || '/';
    return `/${lang}${basePath}`;
  };

  for (const path of staticPaths) {
    const priority =
      path === '' ? '1.0' :
      path === '/privacy-policy' ? '0.3' :
      path.includes('-ludhiana') || path === '/services' ? '0.9' :
      '0.8';

    for (const lang of langs) {
      const loc = `${domain}${getPath(path, lang)}`;
      const alternates = langs.map(l => ({
        lang: l,
        href: `${domain}${getPath(path, l)}`
      }));
      urls.push({ loc, lastmod: buildDate, priority, alternates });
    }
  }

  for (const post of posts) {
    for (const lang of langs) {
      const loc = `${domain}${getPath(`/blog/${post.id}`, lang)}`;
      const alternates = langs.map(l => ({
        lang: l,
        href: `${domain}${getPath(`/blog/${post.id}`, l)}`
      }));
      urls.push({ loc, lastmod: post.isoDate, priority: '0.7', alternates });
    }
  }

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  ${urls.map(({ loc, lastmod, priority, alternates }) => `
  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    ${alternates.map(({ lang, href }) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${href}" />`).join('\n    ')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${alternates.find(a => a.lang === 'en')?.href}" />
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`).join('')}
</urlset>`;

  return new Response(sitemapXml.trim(), {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'max-age=3600'
    }
  });
};
