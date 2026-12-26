<script lang="ts">
  import { onMount, getContext } from 'svelte';
  import { posts } from '$lib/blogData';
  import { localizeLink, getLangUrl } from '$lib';
  import { siteConfig } from '$lib/siteConfig';

  const blogMetaDesc = {
    en: 'Expert articles on hearing loss, hearing aids, speech therapy, stuttering, tinnitus, and voice health from SRI Speech & Hearing Aid Centre, Ludhiana.',
    pa: 'ਲੁਧਿਆਣਾ ਵਿੱਚ ਸੁਣਨ ਸ਼ਕਤੀ ਦੀ ਕਮੀ, ਹੀਅਰਿੰਗ ਏਡਜ਼, ਬੱਚਿਆਂ ਦੀ ਸਪੀਚ ਥੈਰੇਪੀ, ਟਿੰਨੀਟਸ ਅਤੇ ਆਵਾਜ਼ ਸੰਬੰਧੀ ਮਾਹਰ ਲੇਖ।',
    hi: 'लुधियाना में सुनवाई हानि, हियरिंग एड्स, स्पीच थेरेपी, टिनिटस और आवाज के स्वास्थ्य से जुड़े विशेषज्ञ लेख।'
  };

  const ctx = getContext<{ lang: 'en' | 'pa' | 'hi' }>('lang');
  let lang = $derived(ctx?.lang ?? 'en');

  const t = {
    en: {
      label: 'Knowledge Hub',
      title: 'Speech & Hearing Insights',
      sub: 'Practical guides from our Ludhiana clinic team — helping patients and families understand hearing and speech health.',
      ytTitle: 'Watch Hearing & Speech Guides on YouTube',
      ytDesc: 'Subscribe to our official YouTube channel for tips on hearing aids, speech delay, and clinic updates.',
      ytBtn: 'Visit YouTube Channel',
      questionLabel: 'Have a Question?',
      questionTitle: "Don't Wait",
      questionSub: 'Call us today for friendly advice — in Punjabi, Hindi, or English.',
      callBtn: 'Call Now',
      waBtn: 'WhatsApp',
      readMore: 'Read More'
    },
    pa: {
      label: 'ਗਿਆਨ ਕੇਂਦਰ',
      title: 'ਬੋਲਣ ਅਤੇ ਸੁਣਨ ਦੇ ਲੇਖ',
      sub: 'ਸਾਡੀ ਲੁਧਿਆਣਾ ਕਲੀਨਿਕ ਟੀਮ ਦੇ ਲੇਖ — ਮਰੀਜ਼ਾਂ ਅਤੇ ਪਰਿਵਾਰਾਂ ਨੂੰ ਸੁਣਨ ਅਤੇ ਬੋਲਣ ਦੀ ਸਿਹਤ ਨੂੰ ਸਮਝਣ ਵਿੱਚ ਮਦਦ ਕਰਦੇ ਹਨ।',
      ytTitle: 'ਯੂਟਿਊਬ ਤੇ ਸਾਡੀਆਂ ਵੀਡੀਓਜ਼ ਦੇਖੋ',
      ytDesc: 'ਹੀਅਰਿੰਗ ਏਡ ਅਤੇ ਬੋਲਣ ਦੀ ਥੈਰੇਪੀ ਬਾਰੇ ਜਾਣਕਾਰੀ ਲਈ ਸਾਡੇ ਯੂਟਿਊਬ ਚੈਨਲ ਨਾਲ ਜੁੜੋ।',
      ytBtn: 'ਯੂਟਿਊਬ ਚੈਨਲ ਖੋਲ੍ਹੋ',
      questionLabel: 'ਕੋਈ ਸਵਾਲ ਹੈ?',
      questionTitle: 'ਦੇਰੀ ਨਾ ਕਰੋ',
      questionSub: 'ਅੱਜ ਹੀ ਦੋਸਤਾਨਾ ਸਲਾਹ ਲਈ ਫ਼ੋਨ ਕਰੋ — ਪੰਜਾਬੀ, ਹਿੰਦੀ, ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ।',
      callBtn: 'ਹੁਣੇ ਕਾਲ ਕਰੋ',
      waBtn: 'ਵਟਸਐਪ ਕਰੋ',
      readMore: 'ਹੋਰ ਪੜ੍ਹੋ'
    },
    hi: {
      label: 'ज्ञान केंद्र',
      title: 'बोलने और सुनने से जुड़े लेख',
      sub: 'हमारी लुधियाना क्लिनिक टीम के लेख — रोगियों और परिवारों को सुनने और बोलने के स्वास्थ्य को समझने में मदद करते हैं।',
      ytTitle: 'यूट्यूब पर हमारे गाइड वीडियो देखें',
      ytDesc: 'हियरिंग एड्स, स्पीच थेरेपी और क्लिनिक अपडेट के लिए हमारे आधिकारिक यूट्यूब चैनल से जुड़ें।',
      ytBtn: 'यूट्यूब चैनल देखें',
      questionLabel: 'कोई प्रश्न है?',
      questionTitle: 'देरी न करें',
      questionSub: 'दोस्ताना सलाह के लिए आज ही कॉल करें — पंजाबी, हिंदी या अंग्रेजी में।',
      callBtn: 'अभी कॉल करें',
      waBtn: 'व्हाट्सएप करें',
      readMore: 'और पढ़ें'
    }
  };

  onMount(() => {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    document.querySelectorAll('.fade-in').forEach(el => io.observe(el));
    return () => io.disconnect();
  });
</script>

<svelte:head>
  <title>{t[lang].title} | SRI Speech &amp; Hearing Aid Centre, Ludhiana</title>
  <meta name="description" content={blogMetaDesc[lang]} />
  <meta property="og:title" content="{t[lang].title} | SRI Speech & Hearing Aid Centre, Ludhiana" />
  <meta property="og:description" content={blogMetaDesc[lang]} />
  <meta name="twitter:title" content="{t[lang].title} | SRI Speech & Hearing Aid Centre, Ludhiana" />
  <meta name="twitter:description" content={blogMetaDesc[lang]} />
  {@html `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${siteConfig.domain}${getLangUrl('/', lang)}` },
      { "@type": "ListItem", "position": 2, "name": t[lang].label, "item": `${siteConfig.domain}${getLangUrl('/blog', lang)}` }
    ]
  })}<\/script>`}
</svelte:head>

<section class="sec" style="padding-top: calc(var(--nav-h) + 3rem);">
  <div class="wrap fade-in" style="text-align:center; max-width:680px; margin-inline:auto;">
    <p class="t-label">{t[lang].label}</p>
    <h1 class="t-h2" style="margin:0.75rem 0;">{t[lang].title}</h1>
    <p class="t-body-lg" style="margin-top:1rem;">{t[lang].sub}</p>
  </div>
</section>

<section style="padding-bottom: 4rem;">
  <div class="wrap">
    <div class="g3">
      {#each posts as post, i}
        <article class="card fade-in" style="transition-delay:{i * 60}ms; display:flex; flex-direction:column; overflow:hidden;">
          <a href={localizeLink(`/blog/${post.id}`, lang)} class="blog-card-thumb" aria-label={post.title[lang]}>
            <picture>
              <source srcset={post.image.replace('.png', '.webp')} type="image/webp" />
              <img src={post.image} alt={post.title[lang]} loading="lazy" width="600" height="338" />
            </picture>
          </a>
          <div class="blog-card-body">
            <span class="blog-tag">{post.tag[lang]}</span>
            <h2 class="t-h3" style="margin-bottom:0.75rem; font-weight: 700;">
              <a href={localizeLink(`/blog/${post.id}`, lang)}>{post.title[lang]}</a>
            </h2>
            <p class="t-body" style="font-size:0.9375rem; margin-bottom:1.25rem; flex-grow:1;">{post.excerpt[lang]}</p>
            <div class="blog-meta">
              <span>{post.date[lang]} &middot; {post.readTime[lang]}</span>
              <a href={localizeLink(`/blog/${post.id}`, lang)} class="blog-more">{t[lang].readMore} &rarr;</a>
            </div>
          </div>
        </article>
      {/each}
    </div>

    <!-- YouTube Educational CTA -->
    <div class="card yt-banner fade-in">
      <div>
        <h3 class="t-h3" style="margin-bottom:0.5rem;">{t[lang].ytTitle}</h3>
        <p class="t-body">{t[lang].ytDesc}</p>
      </div>
      <a href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer" class="btn btn-green">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>
        {t[lang].ytBtn}
      </a>
    </div>
  </div>
</section>

<div class="wrap fade-in" style="padding-bottom:4rem;">
  <div class="cta-b">
    <p class="t-label" style="color:rgba(255,255,255,0.6);">{t[lang].questionLabel}</p>
    <h2 class="t-h2" style="color:white; margin:0.75rem 0 0.5rem;">{t[lang].questionTitle}</h2>
    <p class="t-body" style="color:rgba(255,255,255,0.75); max-width:460px; margin:0 auto;">{t[lang].questionSub}</p>
    <div class="cta-acts">
      <a href="tel:{siteConfig.phoneHref}" class="btn btn-cream btn-lg">{t[lang].callBtn}</a>
      <a href="https://wa.me/{siteConfig.whatsappPrimary}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-lg">{t[lang].waBtn}</a>
    </div>
  </div>
</div>
