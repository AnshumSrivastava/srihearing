<script lang="ts">
  import { getContext } from 'svelte';
  import { getLangUrl, localizeLink } from '$lib';
  import { siteConfig } from '$lib/siteConfig';
  import { hearingAidCatalog, formatInr, type HearingAidItem } from '$lib/hearingAidCatalog';
  import OfferModal from '$lib/OfferModal.svelte';

  const ctx = getContext<{ lang: 'en' | 'pa' | 'hi' }>('lang');
  let lang = $derived(ctx?.lang ?? 'en');

  let search = $state('');
  let selectedBrand = $state('All');
  let selectedStyle = $state('All');
  let rechargeableOnly = $state(false);
  let bluetoothOnly = $state(false);
  let sortBy = $state<'featured' | 'price-asc' | 'price-desc'>('featured');

  let selectedOffer = $state<HearingAidItem | null>(null);

  const brands = ['All', ...Array.from(new Set(hearingAidCatalog.map((i) => i.brand)))];
  const styles = ['All', 'RIC', 'BTE', 'CIC'];

  let filtered = $derived.by(() => {
    const q = search.trim().toLowerCase();
    let list = hearingAidCatalog.filter((item) => {
      if (selectedBrand !== 'All' && item.brand !== selectedBrand) return false;
      if (selectedStyle !== 'All' && item.style !== selectedStyle) return false;
      if (rechargeableOnly && !item.rechargeable) return false;
      if (bluetoothOnly && !item.bluetooth) return false;
      if (q && !`${item.brand} ${item.model} ${item.style} ${item.bestFor.en}`.toLowerCase().includes(q)) return false;
      return true;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => (a.priceInr ?? Infinity) - (b.priceInr ?? Infinity));
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => (b.priceInr ?? -1) - (a.priceInr ?? -1));
    } else {
      list = [...list].sort((a, b) => Number(Boolean(b.isFeaturedOffer)) - Number(Boolean(a.isFeaturedOffer)));
    }
    return list;
  });

  const t = {
    en: {
      label: 'Hearing Aid Catalogue',
      title: 'Compare Hearing Aids & Prices',
      sub: 'Browse hearing aids available for live trial and fitting at our Ludhiana clinic. Prices for more models are being added — tap any card to get the exact price on WhatsApp.',
      searchPh: 'Search brand or model...',
      brandLbl: 'Brand',
      styleLbl: 'Style',
      sortLbl: 'Sort',
      rechargeable: 'Rechargeable',
      bluetooth: 'Bluetooth',
      claimBtn: 'Claim Offer',
      askBtn: 'Ask Price on WhatsApp',
      empty: 'No hearing aids match those filters. Try clearing a filter.',
      clear: 'Reset Filters',
      showing: 'Showing'
    },
    pa: {
      label: 'ਹੀਅਰਿੰਗ ਏਡ ਕੈਟਾਲੌਗ',
      title: 'ਹੀਅਰਿੰਗ ਏਡ ਅਤੇ ਕੀਮਤਾਂ ਦੀ ਤੁਲਨਾ',
      sub: 'ਲੁਧਿਆਣਾ ਕਲੀਨਿਕ ਵਿੱਚ ਲਾਈਵ ਟ੍ਰਾਇਲ ਲਈ ਉਪਲਬਧ ਹੀਅਰਿੰਗ ਏਡਜ਼ ਦੇਖੋ। ਸਹੀ ਕੀਮਤ ਲਈ ਵਟਸਐਪ ਤੇ ਪੁੱਛੋ।',
      searchPh: 'ਬ੍ਰਾਂਡ ਜਾਂ ਮਾਡਲ ਲੱਭੋ...',
      brandLbl: 'ਬ੍ਰਾਂਡ',
      styleLbl: 'ਸ਼ੈਲੀ',
      sortLbl: 'ਕ੍ਰਮ',
      rechargeable: 'ਰਿਚਾਰਜਯੋਗ',
      bluetooth: 'ਬਲੂਟੁੱਥ',
      claimBtn: 'ਆਫਰ ਲਓ',
      askBtn: "ਵਟਸਐਪ 'ਤੇ ਕੀਮਤ ਪੁੱਛੋ",
      empty: 'ਕੋਈ ਮਾਡਲ ਨਹੀਂ ਮਿਲਿਆ। ਫਿਲਟਰ ਰੀਸੈੱਟ ਕਰੋ।',
      clear: 'ਫਿਲਟਰ ਸਾਫ਼ ਕਰੋ',
      showing: 'ਦਿਖਾ ਰਿਹਾ ਹੈ'
    },
    hi: {
      label: 'हियरिंग एड कैटलॉग',
      title: 'हियरिंग एड्स और कीमतों की तुलना करें',
      sub: 'लुधियाना क्लिनिक में लाइव ट्रायल के लिए उपलब्ध हियरिंग एड्स देखें। सटीक कीमत के लिए व्हाट्सएप पर पूछें।',
      searchPh: 'ब्रांड या मॉडल खोजें...',
      brandLbl: 'ब्रांड',
      styleLbl: 'स्टाइल',
      sortLbl: 'क्रम',
      rechargeable: 'रिचार्जेबल',
      bluetooth: 'ब्लूटूथ',
      claimBtn: 'ऑफर लें',
      askBtn: 'व्हाट्सएप पर कीमत पूछें',
      empty: 'इन फ़िल्टर से कोई मॉडल नहीं मिला। कृपया फ़िल्टर रीसेट करें।',
      clear: 'फ़िल्टर रीसेट करें',
      showing: 'दिखा रहे हैं'
    }
  };

  function resetFilters() {
    search = '';
    selectedBrand = 'All';
    selectedStyle = 'All';
    rechargeableOnly = false;
    bluetoothOnly = false;
    sortBy = 'featured';
  }
</script>

<svelte:head>
  <title>Hearing Aid Catalogue &amp; Prices Ludhiana | {siteConfig.name}</title>
  <meta
    name="description"
    content="Browse and compare rechargeable, CIC, RIC and BTE hearing aids in Ludhiana from Auritron, Signia, Oticon, ReSound, Interton, Hansaton, Rexton and A&amp;M. Featured rechargeable offer at ₹40,000."
  />
  {@html `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${siteConfig.domain}${getLangUrl('/', lang)}` },
      { "@type": "ListItem", "position": 2, "name": "Catalogue", "item": `${siteConfig.domain}${getLangUrl('/catalogue', lang)}` }
    ]
  })}<\/script>`}
  {@html `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Hearing Aid Catalogue — Ludhiana",
    "itemListElement": hearingAidCatalog.map((item, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "item": {
        "@type": "Product",
        "name": `${item.brand} ${item.model}`,
        "brand": { "@type": "Brand", "name": item.brand },
        "description": item.bestFor.en,
        "image": `${siteConfig.domain}${item.image}`,
        ...(item.priceInr
          ? {
              "offers": {
                "@type": "Offer",
                "priceCurrency": "INR",
                "price": item.priceInr,
                "availability": "https://schema.org/InStock",
                "url": `${siteConfig.domain}${getLangUrl('/catalogue', lang)}`
              }
            }
          : {})
      }
    }))
  })}<\/script>`}
</svelte:head>

<section class="sec" style="padding-top: calc(var(--nav-h) + 3.5rem);">
  <div class="wrap">
    <div style="text-align:center; max-width:720px; margin:0 auto 2.5rem;">
      <p class="t-label">{t[lang].label}</p>
      <h1 class="t-h2" style="margin:0.75rem 0;">{t[lang].title}</h1>
      <p class="t-body-lg">{t[lang].sub}</p>
    </div>

    <!-- Interactive Style Guide (tap to filter) -->
    <div class="style-guide" role="group" aria-label="Filter by hearing aid style">
      {#each [
        { key: 'RIC', title: 'RIC (Receiver-in-Canal)', desc: 'Compact, natural sound & most popular rechargeable style.' },
        { key: 'BTE', title: 'BTE (Behind-the-Ear)', desc: 'Durable, easy to handle, ideal for mild to severe loss.' },
        { key: 'CIC', title: 'CIC (Completely-in-Canal)', desc: 'Nearly invisible custom fit inside the ear canal.' }
      ] as sg}
        <button
          type="button"
          class="style-guide-card"
          class:active={selectedStyle === sg.key}
          aria-pressed={selectedStyle === sg.key}
          onclick={() => (selectedStyle = selectedStyle === sg.key ? 'All' : sg.key)}
        >
          <strong>{sg.title}</strong>
          <span>{sg.desc}</span>
        </button>
      {/each}
    </div>

    <!-- Filter Bar -->
    <div class="cat-filters" role="search" aria-label="Filter hearing aids">
      <input
        type="search"
        bind:value={search}
        placeholder={t[lang].searchPh}
        class="cat-search"
        aria-label={t[lang].searchPh}
      />

      <select bind:value={selectedBrand} class="cat-select" aria-label={t[lang].brandLbl}>
        {#each brands as b}
          <option value={b}>{b === 'All' ? `${t[lang].brandLbl}: All` : b}</option>
        {/each}
      </select>

      <select bind:value={selectedStyle} class="cat-select" aria-label={t[lang].styleLbl}>
        {#each styles as s}
          <option value={s}>{s === 'All' ? `${t[lang].styleLbl}: All` : s}</option>
        {/each}
      </select>

      <select bind:value={sortBy} class="cat-select" aria-label={t[lang].sortLbl}>
        <option value="featured">Featured First</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
      </select>

      <label class="cat-check">
        <input type="checkbox" bind:checked={rechargeableOnly} />
        <span>{t[lang].rechargeable}</span>
      </label>

      <label class="cat-check">
        <input type="checkbox" bind:checked={bluetoothOnly} />
        <span>{t[lang].bluetooth}</span>
      </label>
    </div>

    <div class="cat-count-row">
      <span class="t-small">{t[lang].showing} <strong>{filtered.length}</strong> / {hearingAidCatalog.length}</span>
      <button type="button" class="a11y-reset" onclick={resetFilters}>{t[lang].clear}</button>
    </div>

    {#if filtered.length === 0}
      <div class="card" style="padding:3rem; text-align:center;">
        <p class="t-body" style="margin-bottom:1.25rem;">{t[lang].empty}</p>
        <button type="button" class="btn btn-green" onclick={resetFilters}>{t[lang].clear}</button>
      </div>
    {:else}
      <div class="g3 cat-grid">
        {#each filtered as item}
          <article class="card cat-card" class:featured={item.isFeaturedOffer}>
            <div class="cat-card-img">
              <picture>
                <source srcset={item.image.replace('.png', '.webp')} type="image/webp" />
                <img src={item.image} alt="{item.brand} {item.model}" loading="lazy" width="600" height="450" />
              </picture>
              {#if item.isFeaturedOffer}
                <span class="gold-pill cat-img-badge">{item.offerTag?.[lang]}</span>
              {/if}
            </div>

            <div class="cat-card-body">
              <div class="cat-meta-tags">
                <span class="cat-tag">{item.style}</span>
                {#if item.rechargeable}<span class="cat-tag">Rechargeable</span>{/if}
                {#if item.bluetooth}<span class="cat-tag">Bluetooth</span>{/if}
              </div>

              <h2 class="t-h3" style="margin-top:0.25rem;">{item.brand} {item.model}</h2>
              <p class="t-body" style="font-size:0.925rem;">{item.bestFor[lang]}</p>

              <div class="cat-price-box">
                {#if item.priceInr}
                  <strong class="cat-price">{formatInr(item.priceInr)}</strong>
                  <span class="t-small">{item.unitLabel[lang]}</span>
                {:else}
                  <strong class="cat-price-ask">{item.unitLabel[lang]}</strong>
                {/if}
              </div>

              <div style="display:flex; flex-direction:column; gap:0.5rem; margin-top:auto;">
                {#if item.isFeaturedOffer}
                  <button type="button" class="btn btn-green btn-full" onclick={() => (selectedOffer = item)}>
                    {t[lang].claimBtn}
                  </button>
                {/if}
                <a
                  href="https://wa.me/{siteConfig.whatsappForm}?text={encodeURIComponent(
                    `Hello, I would like to know the price and trial details for ${item.brand} ${item.model} (${item.style})${item.priceInr ? ` listed at ${formatInr(item.priceInr)}` : ''} in Ludhiana.`
                  )}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-full"
                  class:btn-outline={item.isFeaturedOffer}
                  class:btn-green={!item.isFeaturedOffer}
                >
                  {t[lang].askBtn}
                </a>
              </div>
            </div>
          </article>
        {/each}
      </div>
    {/if}

    <div class="card" style="margin-top:3rem; padding:2rem; text-align:center; background:var(--gold-soft); border-color:rgba(183,132,44,0.3);">
      <h2 class="t-h3" style="margin-bottom:0.5rem;">Not sure which hearing aid fits your ear &amp; budget?</h2>
      <p class="t-body" style="max-width:560px; margin:0 auto 1.25rem;">Visit our clinic near ESI Hospital, Jawahar Nagar for a clinical hearing evaluation and live trial across brands.</p>
      <div style="display:flex; gap:0.75rem; justify-content:center; flex-wrap:wrap;">
        <a href="tel:{siteConfig.phoneHref}" class="btn btn-green">Call {siteConfig.phoneDisplay}</a>
        <a href={localizeLink('/hearing-test', lang)} class="btn btn-outline">Take Free Hearing Test</a>
      </div>
    </div>
  </div>
</section>

<OfferModal
  open={Boolean(selectedOffer)}
  onclose={() => (selectedOffer = null)}
  offerName={selectedOffer ? `${selectedOffer.brand} ${selectedOffer.model}` : undefined}
  offerPrice={selectedOffer?.priceInr ?? null}
/>
