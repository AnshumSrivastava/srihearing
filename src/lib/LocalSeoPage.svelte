<script lang="ts">
  import { getContext } from 'svelte';
  import { localizeLink, getLangUrl } from '$lib';
  import { siteConfig } from '$lib/siteConfig';

  interface LocalizedText { en: string; pa: string; hi: string; }
  interface Props {
    slug: string;
    label: LocalizedText;
    title: LocalizedText;
    metaTitle: LocalizedText;
    metaDesc: LocalizedText;
    heroDesc: LocalizedText;
    image: string;
    imageAlt: string;
    highlights: { t: LocalizedText; d: LocalizedText }[];
    faqs: { q: string; a: string }[];
    waText: string;
    relatedLinks: { href: string; label: LocalizedText }[];
  }

  let { slug, label, title, metaTitle, metaDesc, heroDesc, image, imageAlt, highlights, faqs, waText, relatedLinks }: Props = $props();
  const ctx = getContext<{ lang: 'en' | 'pa' | 'hi' }>('lang');
  let lang = $derived(ctx?.lang ?? 'en');
</script>

<svelte:head>
  <title>{metaTitle[lang]}</title>
  <meta name="description" content={metaDesc[lang]} />
  <meta property="og:title" content={metaTitle[lang]} />
  <meta property="og:description" content={metaDesc[lang]} />
  <meta property="og:image" content="{siteConfig.domain}{image}" />
  <meta name="twitter:title" content={metaTitle[lang]} />
  <meta name="twitter:description" content={metaDesc[lang]} />
  {@html `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    "name": title[lang],
    "description": metaDesc[lang],
    "areaServed": { "@type": "City", "name": "Ludhiana" },
    "provider": {
      "@type": "MedicalBusiness",
      "name": siteConfig.name,
      "telephone": "+91-79860-29544",
      "url": siteConfig.domain,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Office No. B-18/3697/3, Kochar Market Road, Jawahar Nagar, Near ESI Hospital, Model Gram",
        "addressLocality": "Ludhiana",
        "addressRegion": "Punjab",
        "postalCode": "141001",
        "addressCountry": "IN"
      }
    }
  })}<\/script>`}
  {@html `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a }
    }))
  })}<\/script>`}
  {@html `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${siteConfig.domain}${getLangUrl('/', lang)}` },
      { "@type": "ListItem", "position": 2, "name": title[lang], "item": `${siteConfig.domain}${getLangUrl(`/${slug}`, lang)}` }
    ]
  })}<\/script>`}
</svelte:head>

<section class="sec" style="padding-top: calc(var(--nav-h) + 3rem);">
  <div class="wrap">
    <div class="hero-grid">
      <div>
        <p class="t-label" style="margin-bottom:0.75rem;">{label[lang]}</p>
        <h1 class="t-hero" style="font-size:clamp(2.25rem,4.5vw,3.5rem); margin-bottom:1.25rem;">{title[lang]}</h1>
        <p class="t-body-lg" style="margin-bottom:1.75rem;">{heroDesc[lang]}</p>
        <div class="hero-actions">
          <a href="tel:{siteConfig.phoneHref}" class="btn btn-green btn-lg">Call {siteConfig.phoneDisplay}</a>
          <a href="https://wa.me/{siteConfig.whatsappPrimary}?text={encodeURIComponent(waText)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-lg">Book on WhatsApp</a>
        </div>
        <p class="t-small" style="margin-top:1.25rem;">
          {siteConfig.addressShort} &middot; {siteConfig.hours[lang]}
        </p>
      </div>
      <div class="hero-img" style="aspect-ratio:4/3;">
        <picture>
          <source srcset={image.replace('.png', '.webp')} type="image/webp" />
          <img src={image} alt={imageAlt} width="1024" height="1024" fetchpriority="high" />
        </picture>
      </div>
    </div>
  </div>
</section>

<section class="sec bg-white">
  <div class="wrap">
    <div class="g2">
      {#each highlights as item}
        <div class="card svc-card">
          <h2 class="t-h3">{item.t[lang]}</h2>
          <p class="t-body">{item.d[lang]}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<section class="sec bg-cream">
  <div class="wrap" style="max-width: 820px;">
    <h2 class="t-h2" style="text-align:center; margin-bottom:2rem;">Frequently Asked Questions</h2>
    <div class="faq-list">
      {#each faqs as f, i}
        <details class="faq-item" open={i === 0}>
          <summary class="faq-q">{f.q}</summary>
          <p class="faq-a">{f.a}</p>
        </details>
      {/each}
    </div>
    <div style="display:flex; gap:0.75rem; justify-content:center; flex-wrap:wrap; margin-top:2.5rem;">
      {#each relatedLinks as link}
        <a href={localizeLink(link.href, lang)} class="btn btn-outline">{link.label[lang]}</a>
      {/each}
    </div>
  </div>
</section>
