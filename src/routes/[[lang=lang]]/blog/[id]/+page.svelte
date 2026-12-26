<script lang="ts">
  import { getContext } from 'svelte';
  import { page } from '$app/stores';
  import { posts } from '$lib/blogData';
  import { localizeLink, getLangUrl } from '$lib';
  import { siteConfig } from '$lib/siteConfig';

  const ctx = getContext<{ lang: 'en' | 'pa' | 'hi' }>('lang');
  let lang = $derived(ctx?.lang ?? 'en');

  let post = $derived(posts.find(p => p.id === $page.params.id));

  const t = {
    en: {
      back: 'Back to Blog',
      notFound: 'Post Not Found',
      notFoundDesc: 'Sorry, the article you are looking for does not exist.',
      ctaTitle: 'Need Personalised Guidance?',
      ctaDesc: 'Visit our Ludhiana clinic near ESI Hospital, Jawahar Nagar for a professional hearing evaluation or speech consultation.',
      callBtn: 'Call Now',
      waBtn: 'WhatsApp Us',
      testBtn: 'Take Free Online Hearing Test'
    },
    pa: {
      back: 'ਬਲੌਗ ਤੇ ਵਾਪਸ ਜਾਓ',
      notFound: 'ਲੇਖ ਨਹੀਂ ਮਿਲਿਆ',
      notFoundDesc: 'ਮਾਫ਼ ਕਰਨਾ, ਜਿਹੜਾ ਲੇਖ ਤੁਸੀਂ ਲੱਭ ਰਹੇ ਹੋ ਉਹ ਮੌਜੂਦ ਨਹੀਂ ਹੈ।',
      ctaTitle: 'ਕੀ ਤੁਹਾਨੂੰ ਮਾਹਿਰ ਸਲਾਹ ਚਾਹੀਦੀ ਹੈ?',
      ctaDesc: 'ਸੁਣਨ ਦੀ ਜਾਂਚ ਜਾਂ ਸਪੀਚ ਥੈਰੇਪੀ ਲਈ ਲੁਧਿਆਣਾ ਵਿੱਚ ਸਾਡੇ ਕਲੀਨਿਕ ਤੇ ਆਓ।',
      callBtn: 'ਹੁਣੇ ਕਾਲ ਕਰੋ',
      waBtn: 'ਵਟਸਐਪ ਕਰੋ',
      testBtn: 'ਮੁਫ਼ਤ ਔਨਲਾਈਨ ਸੁਣਨ ਟੈਸਟ'
    },
    hi: {
      back: 'ब्लॉग पर वापस जाएं',
      notFound: 'लेख नहीं मिला',
      notFoundDesc: 'क्षमा करें, आप जो लेख ढूंढ रहे हैं वह मौजूद नहीं है।',
      ctaTitle: 'क्या आपको व्यक्तिगत सलाह चाहिए?',
      ctaDesc: 'सुनने की जांच या स्पीच थेरेपी के लिए लुधियाना में हमारे क्लिनिक पर आएं।',
      callBtn: 'अभी कॉल करें',
      waBtn: 'व्हाट्सएप करें',
      testBtn: 'मुफ्त ऑनलाइन श्रवण जांच'
    }
  };
</script>

<svelte:head>
  {#if post}
    <title>{post.title[lang]} | SRI Speech &amp; Hearing Aid Centre</title>
    <meta name="description" content={post.excerpt[lang]} />
    <meta property="og:type" content="article" />
    <meta property="og:title" content="{post.title[lang]} | SRI Speech & Hearing Aid Centre" />
    <meta property="og:description" content={post.excerpt[lang]} />
    <meta property="og:image" content="{siteConfig.domain}{post.image}" />
    <meta name="twitter:title" content="{post.title[lang]} | SRI Speech & Hearing Aid Centre" />
    <meta name="twitter:description" content={post.excerpt[lang]} />
    <meta name="twitter:image" content="{siteConfig.domain}{post.image}" />

    {@html `<script type="application/ld+json">${JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `${siteConfig.domain}${getLangUrl(`/blog/${post.id}`, lang)}`
      },
      "headline": post.title[lang],
      "description": post.excerpt[lang],
      "image": `${siteConfig.domain}${post.image}`,
      "datePublished": post.isoDate,
      "dateModified": post.isoDate,
      "author": {
        "@type": "Organization",
        "name": siteConfig.name,
        "url": siteConfig.domain
      },
      "publisher": {
        "@type": "Organization",
        "name": siteConfig.name,
        "logo": {
          "@type": "ImageObject",
          "url": `${siteConfig.domain}/logo.png`
        }
      }
    })}<\/script>`}

    {@html `<script type="application/ld+json">${JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${siteConfig.domain}${getLangUrl('/', lang)}` },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${siteConfig.domain}${getLangUrl('/blog', lang)}` },
        { "@type": "ListItem", "position": 3, "name": post.title[lang], "item": `${siteConfig.domain}${getLangUrl(`/blog/${post.id}`, lang)}` }
      ]
    })}<\/script>`}
  {:else}
    <title>Post Not Found | SRI Clinic</title>
  {/if}
</svelte:head>

<section class="sec" style="padding-top: calc(var(--nav-h) + 3rem); min-height: 70vh;">
  <div class="wrap" style="max-width: 800px; margin-inline: auto;">
    <div style="margin-bottom: 2rem;">
      <a href={localizeLink('/blog', lang)} class="btn btn-outline" style="min-height: 40px; padding: 0.5rem 1.25rem; font-size: 0.875rem;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 16px; height: 16px;"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
        {t[lang].back}
      </a>
    </div>

    {#if post}
      <article>
        <div style="display: flex; gap: 0.75rem; align-items: center; margin-bottom: 1rem; flex-wrap: wrap;">
          <span class="blog-tag" style="margin-bottom: 0;">{post.tag[lang]}</span>
          <span style="color: var(--muted); font-size: 0.875rem;">&bull;</span>
          <time datetime={post.isoDate} style="color: var(--muted); font-size: 0.875rem;">{post.date[lang]} &middot; {post.readTime[lang]}</time>
        </div>

        <h1 class="t-h2" style="font-size: clamp(2rem, 4.5vw, 3rem); margin-bottom: 1.5rem; line-height: 1.15; font-weight: 800;">
          {post.title[lang]}
        </h1>

        <div class="blog-hero-img">
          <picture>
            <source srcset={post.image.replace('.png', '.webp')} type="image/webp" />
            <img src={post.image} alt={post.title[lang]} width="800" height="450" />
          </picture>
        </div>

        <div class="card" style="padding: clamp(1.5rem, 4vw, 2.5rem); margin-bottom: 2.5rem; background: var(--white); box-shadow: var(--sh-sm);">
          <div style="display: flex; flex-direction: column; gap: 1.5rem;">
            {#each post.content[lang] as paragraph}
              <p class="t-body" style="font-size: 1.0625rem; line-height: 1.8;">
                {paragraph}
              </p>
            {/each}
          </div>
        </div>

        <!-- Post Conversion CTA -->
        <div class="card" style="padding: 2rem; background: rgba(123,45,142,0.04); text-align: center;">
          <h2 class="t-h3" style="margin-bottom: 0.5rem;">{t[lang].ctaTitle}</h2>
          <p class="t-body" style="max-width: 560px; margin: 0 auto 1.5rem;">{t[lang].ctaDesc}</p>
          <div style="display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap;">
            <a href="tel:{siteConfig.phoneHref}" class="btn btn-green">{t[lang].callBtn}</a>
            <a href="https://wa.me/{siteConfig.whatsappPrimary}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">{t[lang].waBtn}</a>
            <a href={localizeLink('/hearing-test', lang)} class="btn btn-outline">{t[lang].testBtn}</a>
          </div>
        </div>
      </article>
    {:else}
      <div style="text-align: center; padding: 4rem 1.5rem;">
        <h2 class="t-h2">{t[lang].notFound}</h2>
        <p class="t-body" style="margin-top: 1rem; margin-bottom: 2rem;">{t[lang].notFoundDesc}</p>
        <a href={localizeLink('/blog', lang)} class="btn btn-green">{t[lang].back}</a>
      </div>
    {/if}
  </div>
</section>
