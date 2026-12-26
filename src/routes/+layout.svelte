<script lang="ts">
  import type { Snippet } from 'svelte';
  let { children }: { children: Snippet } = $props();
  import '../app.css';
  import { onMount, setContext } from 'svelte';
  import { page } from '$app/stores';
  import { browser } from '$app/environment';
  import { localizeLink, getLangUrl } from '$lib';
  import { siteConfig, socialLinksList } from '$lib/siteConfig';
  import AccessibilityMenu from '$lib/AccessibilityMenu.svelte';
  import OfferModal from '$lib/OfferModal.svelte';
  import { featuredOffer, formatInr } from '$lib/hearingAidCatalog';

  let mobileOpen = $state(false);
  let scrolled = $state(false);
  let langOpen = $state(false);
  let mapOpen = $state(false);
  let offerOpen = $state(false);
  let offerBarDismissed = $state(false);
  let langRef = $state<HTMLElement | null>(null);

  // Reactively derive the language from the URL route parameter
  let lang = $derived<('en' | 'pa' | 'hi')>(($page.params.lang as 'en' | 'pa' | 'hi') || 'en');
  let ogLocale = $derived(lang === 'pa' ? 'pa_IN' : lang === 'hi' ? 'hi_IN' : 'en_IN');
  // Reactively derive if we are in standalone mode or on the hearing test page
  let isStandalone = $derived(browser && $page.url.searchParams.has('standalone'));
  let isHearingTest = $derived($page.url.pathname.includes('/hearing-test'));

  onMount(() => {
    try {
      offerBarDismissed = localStorage.getItem('sri_offer_bar_dismissed') === '1';
    } catch {
      // ignore storage errors
    }
    const onScroll = () => { scrolled = window.scrollY > 10; };
    const onClick = (e: MouseEvent) => { if (langRef && !langRef.contains(e.target as Node)) langOpen = false; };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        mobileOpen = false;
        mapOpen = false;
        langOpen = false;
        offerOpen = false;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  });

  function dismissOfferBar() {
    offerBarDismissed = true;
    try {
      localStorage.setItem('sri_offer_bar_dismissed', '1');
    } catch {
      // ignore storage errors
    }
  }

  // Share reactive language getter and offer modal opener via context
  setContext('lang', { get lang() { return lang; } });
  setContext('offer', { open: () => { offerOpen = true; } });

  const t = {
    en: {
      nav: ['Services', 'Catalogue', 'Hearing Test', 'Blog', 'Contact'],
      links: ['/services', '/catalogue', '/hearing-test', '/blog', '/#contact'],
      call: 'Call Now',
      wa: 'WhatsApp',
      directions: 'Directions',
      followUs: 'Follow Us',
      privacy: 'Privacy Policy',
      skip: 'Skip to main content',
      textFirst: 'Prefer text? Message us on WhatsApp or email anytime — no phone call needed.'
    },
    pa: {
      nav: ['ਸੇਵਾਵਾਂ', 'ਕੈਟਾਲੌਗ', 'ਸੁਣਨ ਟੈਸਟ', 'ਬਲੌਗ', 'ਸੰਪਰਕ'],
      links: ['/services', '/catalogue', '/hearing-test', '/blog', '/#contact'],
      call: 'ਕਾਲ ਕਰੋ',
      wa: 'ਵਟਸਐਪ',
      directions: 'ਦਿਸ਼ਾ',
      followUs: 'ਸਾਨੂੰ ਫਾਲੋ ਕਰੋ',
      privacy: 'ਪਰਦੇਦਾਰੀ ਨੀਤੀ',
      skip: 'ਮੁੱਖ ਸਮੱਗਰੀ ਤੇ ਜਾਓ',
      textFirst: "ਲਿਖ ਕੇ ਗੱਲ ਕਰਨਾ ਪਸੰਦ ਹੈ? ਵਟਸਐਪ ਜਾਂ ਈਮੇਲ ਤੇ ਸੁਨੇਹਾ ਭੇਜੋ — ਫ਼ੋਨ ਦੀ ਲੋੜ ਨਹੀਂ।"
    },
    hi: {
      nav: ['सेवाएं', 'कैटलॉग', 'श्रवण परीक्षण', 'ब्लॉग', 'संपर्क'],
      links: ['/services', '/catalogue', '/hearing-test', '/blog', '/#contact'],
      call: 'कॉल करें',
      wa: 'व्हाट्सएप',
      directions: 'रास्ता',
      followUs: 'हमें फॉलो करें',
      privacy: 'गोपनीयता नीति',
      skip: 'मुख्य सामग्री पर जाएं',
      textFirst: 'लिखकर संपर्क करना चाहते हैं? व्हाट्सएप या ईमेल करें — फ़ोन कॉल जरूरी नहीं।'
    }
  };
  const langNames: Record<string, string> = { en: 'English', pa: 'ਪੰਜਾਬੀ', hi: 'हिंदी' };
  const wa = siteConfig.whatsappPrimary;
  const waMsg = encodeURIComponent('Hello, I would like to book an appointment at SRI Speech & Hearing Aid Centre, Ludhiana.');
</script>

<svelte:head>
  <!-- Canonical URL -->
  <link rel="canonical" href="{siteConfig.domain}{getLangUrl($page.url.pathname, lang)}" />

  <!-- Alternate Language Hreflang Tags (SEO & AIO crawl standard) -->
  <link rel="alternate" hreflang="en" href="{siteConfig.domain}{getLangUrl($page.url.pathname, 'en')}" />
  <link rel="alternate" hreflang="pa" href="{siteConfig.domain}{getLangUrl($page.url.pathname, 'pa')}" />
  <link rel="alternate" hreflang="hi" href="{siteConfig.domain}{getLangUrl($page.url.pathname, 'hi')}" />
  <link rel="alternate" hreflang="x-default" href="{siteConfig.domain}{getLangUrl($page.url.pathname, 'en')}" />

  <!-- Social Open Graph Metadata -->
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={siteConfig.name} />
  <meta property="og:url" content="{siteConfig.domain}{getLangUrl($page.url.pathname, lang)}" />
  <meta property="og:title" content="SRI Speech &amp; Hearing Aid Centre | Ludhiana, Punjab" />
  <meta property="og:description" content="Expert audiological evaluations, advanced rechargeable hearing aids, and compassionate speech therapy for children and adults in Ludhiana, Punjab. Near ESI Hospital." />
  <meta property="og:image" content="{siteConfig.domain}/images/og-cover.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:locale" content={ogLocale} />
  {#if lang !== 'en'}<meta property="og:locale:alternate" content="en_IN" /><OfferModal open={offerOpen} onclose={() => (offerOpen = false)} />
{/if}
  {#if lang !== 'pa'}<meta property="og:locale:alternate" content="pa_IN" /><OfferModal open={offerOpen} onclose={() => (offerOpen = false)} />
{/if}
  {#if lang !== 'hi'}<meta property="og:locale:alternate" content="hi_IN" /><OfferModal open={offerOpen} onclose={() => (offerOpen = false)} />
{/if}

  <!-- Twitter / X Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="SRI Speech &amp; Hearing Aid Centre | Ludhiana" />
  <meta name="twitter:description" content="Expert audiological evaluations, rechargeable hearing aids, and speech therapy in Ludhiana, Punjab. Book a consultation today." />
  <meta name="twitter:image" content="{siteConfig.domain}/images/og-cover.jpg" />
  {@html `<script type="application/ld+json">
    ${JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": `${siteConfig.domain}/#website`,
          "url": `${siteConfig.domain}/`,
          "name": siteConfig.name,
          "alternateName": siteConfig.alternateName,
          "description": "Expert audiological evaluations, advanced rechargeable hearing aids, and compassionate speech therapy in Ludhiana, Punjab.",
          "publisher": {
            "@type": "MedicalOrganization",
            "name": siteConfig.name,
            "logo": {
              "@type": "ImageObject",
              "url": `${siteConfig.domain}/logo.png`
            }
          }
        },
        {
          "@type": "SiteNavigationElement",
          "@id": `${siteConfig.domain}/#navigation`,
          "name": t[lang].nav,
          "url": t[lang].links.map(l => {
            const path = l.startsWith('/#') ? '/' + l.substring(1) : l;
            return `${siteConfig.domain}${getLangUrl(path, lang)}`;
          })
        }
      ]
    })}
  </script>`}
</svelte:head>

<!-- Skip to main content (keyboard & screen reader users) -->
<a href="#main-content" class="skip-link">{t[lang].skip}</a>

<!-- Navbar -->
{#if !isStandalone}
{#if !offerBarDismissed}
  <div class="offer-topbar" role="region" aria-label="Special Offer">
    <div class="wrap offer-topbar-inner">
      <button type="button" class="offer-topbar-btn" onclick={() => (offerOpen = true)}>
        <span class="offer-topbar-dot" aria-hidden="true"></span>
        <span>
          <strong>{featuredOffer.brand} Rechargeable Hearing Aid</strong> — {formatInr(featuredOffer.priceInr ?? 40000)}
          <span class="offer-topbar-cta">Claim Offer &rarr;</span>
        </span>
      </button>
      <button type="button" class="offer-topbar-close" onclick={dismissOfferBar} aria-label="Dismiss offer announcement">
        &times;
      </button>
    </div>
  </div>
{/if}
<nav class="nav" class:scrolled class:with-topbar={!offerBarDismissed} aria-label="Main navigation">
  <div class="wrap nav-inner">
    <a href={localizeLink('/', lang)} class="logo" aria-label="SRI Home">
      <img src="/logo.png" alt="SRI Speech & Hearing logo" class="logo-img" width="40" height="40" />
      <div><span class="logo-name">{siteConfig.shortName}</span><span class="logo-sub">Ludhiana, Punjab</span></div>
    </a>

    <ul class="nav-links">
      {#each t[lang].nav as label, i}
        {@const target = localizeLink(t[lang].links[i], lang)}
        <li>
          <a href={target} aria-current={$page.url.pathname === target ? 'page' : undefined}>{label}</a>
        </li>
      {/each}
    </ul>

    <div class="nav-right">
      <AccessibilityMenu />
      <div class="lang-w" bind:this={langRef}>
        <button class="lang-btn" onclick={() => langOpen = !langOpen} aria-label="Switch Language" aria-expanded={langOpen}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          {langNames[lang]}
          <svg class="lang-chev" class:open={langOpen} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        {#if langOpen}
          <div class="lang-menu">
            {#each (['en','pa','hi'] as const) as l}
              <a class="lang-menu-item" class:active={lang===l} href={getLangUrl($page.url.pathname, l)} onclick={() => { langOpen = false; }}>
                {langNames[l]}
              </a>
            {/each}
          </div>
        <OfferModal open={offerOpen} onclose={() => (offerOpen = false)} />
{/if}
      </div>

      <a href="tel:{siteConfig.phoneHref}" class="btn btn-green">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.8.36 1.58.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c1.23.34 2.01.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        {t[lang].call}
      </a>

      <button class="hamburger" onclick={() => mobileOpen = true} aria-label="Menu" aria-expanded={mobileOpen}><span></span><span></span><span></span></button>
    </div>
  </div>
</nav>
<OfferModal open={offerOpen} onclose={() => (offerOpen = false)} />
{/if}

<!-- Mobile -->
{#if mobileOpen}
<div class="mob-ov" role="dialog" aria-modal="true" aria-label="Mobile menu">
  <button class="mob-close" onclick={() => mobileOpen = false} aria-label="Close">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
  </button>
  {#each t[lang].nav as label, i}
    <a href={localizeLink(t[lang].links[i], lang)} onclick={() => mobileOpen = false}>{label}</a>
  {/each}
  <div style="display:flex; gap:0.5rem; margin-top:1rem;">
    {#each (['en','pa','hi'] as const) as l}
      <a class="btn" class:btn-green={lang===l} class:btn-outline={lang!==l} style="padding:0.5rem 1rem; min-height:40px; font-size:0.875rem; display: inline-flex; align-items: center; justify-content: center;" href={getLangUrl($page.url.pathname, l)} onclick={() => { mobileOpen = false; }}>
        {langNames[l]}
      </a>
    {/each}
  </div>
  <a href="tel:{siteConfig.phoneHref}" class="btn btn-green btn-lg" style="margin-top:0.5rem;">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.8.36 1.58.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c1.23.34 2.01.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
    {t[lang].call}
  </a>
</div>
<OfferModal open={offerOpen} onclose={() => (offerOpen = false)} />
{/if}

<main id="main-content" tabindex="-1">
  {@render children()}
</main>

{#if !isStandalone && !isHearingTest}
<!-- Footer -->
<footer class="footer">
  <div class="wrap">
    <div class="ft-grid">
      <div class="ft-brand">
        <div class="ft-logo">
          <img src="/logo.png" alt="SRI Speech & Hearing logo" class="ft-logo-img" width="36" height="36" />
          <div><span class="ft-logo-name">{siteConfig.shortName}</span><br><span class="ft-logo-sub">Ludhiana, Punjab</span></div>
        </div>
        <p>Trusted speech therapy and hearing aid services in Ludhiana. Serving patients of all ages with compassion and clinical expertise.</p>
        <p class="ft-text-first">{t[lang].textFirst}</p>
        <div class="ft-social" aria-label={t[lang].followUs}>
          {#each socialLinksList as s}
            <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label="{s.label} — {siteConfig.name}" class="ft-social-btn" title={s.label}>
              {#if s.id === 'facebook'}
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              {:else if s.id === 'instagram'}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              {:else if s.id === 'youtube'}
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>
              <OfferModal open={offerOpen} onclose={() => (offerOpen = false)} />
{/if}
            </a>
          {/each}
        </div>
      </div>
      <div class="ft-col"><h4>Services</h4><ul>
        <li><a href={localizeLink('/hearing-aids-ludhiana', lang)}>Hearing Aids Ludhiana</a></li>
        <li><a href={localizeLink('/speech-therapy-ludhiana', lang)}>Speech Therapy Ludhiana</a></li>
        <li><a href={localizeLink('/audiometry-test-ludhiana', lang)}>Audiometry / PTA Test</a></li>
        <li><a href={localizeLink('/services#voice', lang)}>Voice Therapy</a></li>
        <li><a href={localizeLink('/services#tinnitus', lang)}>Tinnitus Care</a></li>
      </ul></div>
      <div class="ft-col"><h4>Quick Links</h4><ul>
        <li><a href={localizeLink('/', lang)}>Home</a></li>
        <li><a href={localizeLink('/#about', lang)}>About Us</a></li>
        <li><a href={localizeLink('/services', lang)}>All Services</a></li>
        <li><a href={localizeLink('/catalogue', lang)}>Catalogue &amp; Prices</a></li>
        <li><a href={localizeLink('/hearing-test', lang)}>Free Hearing Test</a></li>
        <li><a href={localizeLink('/blog', lang)}>Blog</a></li>
        <li><a href={localizeLink('/privacy-policy', lang)}>{t[lang].privacy}</a></li>
      </ul></div>
      <div class="ft-col"><h4>Contact</h4><ul>
        <li><a href="tel:{siteConfig.phoneHref}">{siteConfig.phoneDisplay}</a></li>
        <li><a href="tel:{siteConfig.secondaryPhoneHref}">{siteConfig.secondaryPhoneDisplay}</a></li>
        <li><a href="mailto:{siteConfig.email}">{siteConfig.email}</a></li>
        <li><a href="https://wa.me/{wa}?text={waMsg}" target="_blank" rel="noopener noreferrer">WhatsApp Us</a></li>
        <li><a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer">Get Directions</a></li>
        <li class="ft-hours">{siteConfig.hours[lang]}</li>
      </ul></div>
    </div>
    <div class="ft-btm">
      <div style="display: flex; flex-direction: column; gap: 0.35rem; text-align: left;">
        <span>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</span>
        <span>{siteConfig.address.en}</span>
      </div>
      <div style="display: flex; gap: 0.75rem; align-items: center; flex-wrap: wrap; margin-top: 0.5rem;">
        <span style="color: rgba(255,255,255,0.45); font-size: 0.8125rem;">Language / ਭਾਸ਼ਾ / भाषा:</span>
        <a href={getLangUrl($page.url.pathname, 'en')} style="color: rgba(255,255,255,0.7); font-size: 0.8125rem; font-weight: 600; text-decoration: none;">English</a>
        <span style="color: rgba(255,255,255,0.25); font-size: 0.8125rem;">&bull;</span>
        <a href={getLangUrl($page.url.pathname, 'pa')} style="color: rgba(255,255,255,0.7); font-size: 0.8125rem; font-weight: 600; text-decoration: none;">ਪੰਜਾਬੀ</a>
        <span style="color: rgba(255,255,255,0.25); font-size: 0.8125rem;">&bull;</span>
        <a href={getLangUrl($page.url.pathname, 'hi')} style="color: rgba(255,255,255,0.7); font-size: 0.8125rem; font-weight: 600; text-decoration: none;">हिंदी</a>
        <span style="color: rgba(255,255,255,0.25); font-size: 0.8125rem;">&bull;</span>
        <a href="#main-content" class="ft-backtop">Back to Top &uarr;</a>
      </div>
    </div>
  </div>
</footer>

<!-- FAB buttons (desktop/tablet) -->
<div class="fab-stack">
  <button class="fab fab-map" onclick={() => mapOpen = !mapOpen} aria-label="Find us on map" aria-expanded={mapOpen}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
  </button>
  <a href="https://wa.me/{wa}?text={waMsg}" class="fab fab-wa" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
    <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
  </a>
</div>

<!-- Mobile Sticky Bottom CTA Bar -->
<div class="mob-cta-bar" aria-label="Quick contact actions">
  <a href="tel:{siteConfig.phoneHref}" class="mob-cta-item mob-cta-call">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.8.36 1.58.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c1.23.34 2.01.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
    <span>{t[lang].call}</span>
  </a>
  <a href="https://wa.me/{wa}?text={waMsg}" target="_blank" rel="noopener noreferrer" class="mob-cta-item mob-cta-wa">
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
    <span>{t[lang].wa}</span>
  </a>
  <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer" class="mob-cta-item mob-cta-map">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
    <span>{t[lang].directions}</span>
  </a>
</div>

<!-- Map popup -->
{#if mapOpen}
<div class="map-overlay" onclick={() => mapOpen = false} onkeydown={(e) => { if (e.key === 'Escape') mapOpen = false; }} role="button" tabindex="0" aria-label="Close Map Overlay">
  <div class="map-popup" onclick={(e) => e.stopPropagation()} onkeydown={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="map-title" tabindex="-1">
    <div class="map-popup-header">
      <h3 id="map-title">Find Us</h3>
      <button class="map-popup-close" onclick={() => mapOpen = false} aria-label="Close map">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
    <iframe
      src={siteConfig.mapsEmbedUrl}
      width="100%" height="100%" style="border:0; border-radius: 0 0 16px 16px;" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade"
      title="SRI Speech & Hearing Aid Centre Location"
    ></iframe>
    <div class="map-popup-footer">
      <p>{siteConfig.addressShort}</p>
      <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer" class="btn btn-green">Get Directions</a>
    </div>
  </div>
</div>
<OfferModal open={offerOpen} onclose={() => (offerOpen = false)} />
{/if}
<OfferModal open={offerOpen} onclose={() => (offerOpen = false)} />
{/if}
