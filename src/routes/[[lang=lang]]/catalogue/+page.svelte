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
      label: 'Hearing Aid Store',
      title: 'Hearing Aids Catalogue',
      searchPh: 'Search Auditron, Signia, Hansaton, RIC, rechargeable...',
      brandLbl: 'Brand',
      styleLbl: 'Style',
      featuresLbl: 'Features',
      sortLbl: 'Sort by',
      rechargeable: 'Rechargeable',
      bluetooth: 'Bluetooth',
      claimBtn: 'Claim Clinic Offer',
      askBtn: 'Ask Price on WhatsApp',
      inStock: 'In stock — Free trial in Ludhiana',
      ratingLbl: 'Clinic verified',
      empty: 'No hearing aids match those filters. Try clearing a filter.',
      clear: 'Clear all filters',
      results: 'results'
    },
    pa: {
      label: 'ਹੀਅਰਿੰਗ ਏਡ ਸਟੋਰ',
      title: 'ਹੀਅਰਿੰਗ ਏਡ ਕੈਟਾਲੌਗ',
      searchPh: 'ਬ੍ਰਾਂਡ ਜਾਂ ਮਾਡਲ ਲੱਭੋ...',
      brandLbl: 'ਬ੍ਰਾਂਡ',
      styleLbl: 'ਸ਼ੈਲੀ',
      featuresLbl: 'ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ',
      sortLbl: 'ਕ੍ਰਮ',
      rechargeable: 'ਰਿਚਾਰਜਯੋਗ',
      bluetooth: 'ਬਲੂਟੁੱਥ',
      claimBtn: 'ਆਫਰ ਲਓ',
      askBtn: "ਵਟਸਐਪ 'ਤੇ ਕੀਮਤ ਪੁੱਛੋ",
      inStock: 'ਉਪਲਬਧ — ਮੁਫ਼ਤ ਟ੍ਰਾਇਲ',
      ratingLbl: 'ਕਲੀਨਿਕ ਪ੍ਰਮਾਣਿਤ',
      empty: 'ਕੋਈ ਮਾਡਲ ਨਹੀਂ ਮਿਲਿਆ। ਫਿਲਟਰ ਰੀਸੈੱਟ ਕਰੋ।',
      clear: 'ਫਿਲਟਰ ਸਾਫ਼ ਕਰੋ',
      results: 'ਨਤੀਜੇ'
    },
    hi: {
      label: 'हियरिंग एड स्टोर',
      title: 'हियरिंग एड कैटलॉग',
      searchPh: 'ब्रांड या मॉडल खोजें...',
      brandLbl: 'ब्रांड',
      styleLbl: 'स्टाइल',
      featuresLbl: 'फीचर्स',
      sortLbl: 'क्रम',
      rechargeable: 'रिचार्जेबल',
      bluetooth: 'ब्लूटूथ',
      claimBtn: 'ऑफर लें',
      askBtn: 'व्हाट्सएप पर कीमत पूछें',
      inStock: 'उपलब्ध — मुफ्त ट्रायल',
      ratingLbl: 'क्लिनिक प्रमाणित',
      empty: 'इन फ़िल्टर से कोई मॉडल नहीं मिला। कृपया फ़िल्टर रीसेट करें।',
      clear: 'सभी फ़िल्टर हटाएं',
      results: 'परिणाम'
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

<section class="amz-page">
  <!-- Amazon-style top search bar strip -->
  <div class="amz-topbar">
    <div class="wrap amz-topbar-inner">
      <div class="amz-heading">
        <span class="amz-kicker">{t[lang].label}</span>
        <h1 class="amz-title">{t[lang].title}</h1>
      </div>

      <div class="amz-search-wrap" role="search">
        <input
          type="search"
          bind:value={search}
          placeholder={t[lang].searchPh}
          class="amz-search-input"
          aria-label={t[lang].searchPh}
        />
        <span class="amz-search-btn" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>
      </div>
    </div>
  </div>

  <!-- Results meta bar -->
  <div class="amz-subbar">
    <div class="wrap amz-subbar-inner">
      <p class="amz-result-count">
        <strong>1–{filtered.length}</strong> of <strong>{hearingAidCatalog.length}</strong> {t[lang].results}
        {#if selectedBrand !== 'All'} for <strong>"{selectedBrand}"</strong>{/if}
        {#if selectedStyle !== 'All'} &middot; <strong>{selectedStyle}</strong>{/if}
      </p>

      <div class="amz-sort-wrap">
        <label for="amz-sort">{t[lang].sortLbl}:</label>
        <select id="amz-sort" bind:value={sortBy} class="amz-sort-select">
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
    </div>
  </div>

  <div class="wrap amz-layout">
    <!-- Left Sidebar Filters -->
    <aside class="amz-sidebar" aria-label="Catalogue filters">
      <div class="amz-filter-group">
        <h2>{t[lang].brandLbl}</h2>
        <div class="amz-filter-list">
          {#each brands as b}
            <button
              type="button"
              class="amz-filter-opt"
              class:active={selectedBrand === b}
              onclick={() => (selectedBrand = b)}
            >
              <span class="amz-radio" aria-hidden="true"></span>
              <span>{b}</span>
            </button>
          {/each}
        </div>
      </div>

      <div class="amz-filter-group">
        <h2>{t[lang].styleLbl}</h2>
        <div class="amz-style-pills">
          {#each styles as s}
            <button
              type="button"
              class="amz-pill"
              class:active={selectedStyle === s}
              onclick={() => (selectedStyle = s)}
            >
              {s}
            </button>
          {/each}
        </div>
      </div>

      <div class="amz-filter-group">
        <h2>{t[lang].featuresLbl}</h2>
        <label class="amz-check-row">
          <input type="checkbox" bind:checked={rechargeableOnly} />
          <span>{t[lang].rechargeable}</span>
        </label>
        <label class="amz-check-row">
          <input type="checkbox" bind:checked={bluetoothOnly} />
          <span>{t[lang].bluetooth}</span>
        </label>
      </div>

      <button type="button" class="amz-clear-link" onclick={resetFilters}>
        {t[lang].clear}
      </button>
    </aside>

    <!-- Main Product Grid -->
    <div class="amz-main">
      {#if filtered.length === 0}
        <div class="amz-empty">
          <p>{t[lang].empty}</p>
          <button type="button" class="amz-btn-primary" onclick={resetFilters}>{t[lang].clear}</button>
        </div>
      {:else}
        <div class="amz-grid">
          {#each filtered as item}
            <article class="amz-card" class:featured={item.isFeaturedOffer}>
              <div class="amz-img-well">
                {#if item.isFeaturedOffer}
                  <span class="amz-deal-badge">Limited Offer</span>
                {/if}
                <picture>
                  <source srcset={item.image.replace('.png', '.webp')} type="image/webp" />
                  <img src={item.image} alt="{item.brand} {item.model}" loading="lazy" width="600" height="450" />
                </picture>
              </div>

              <div class="amz-card-body">
                <span class="amz-brand-label">{item.brand}</span>
                <h2 class="amz-product-title">{item.brand} {item.model}</h2>

                <div class="amz-rating" aria-label="5 out of 5 stars clinic rated">
                  <span class="amz-stars" aria-hidden="true">★★★★★</span>
                  <span class="amz-rating-text">{t[lang].ratingLbl}</span>
                </div>

                <p class="amz-desc">{item.bestFor[lang]}</p>

                <div class="amz-tags">
                  <span class="amz-tag">{item.style}</span>
                  {#if item.rechargeable}<span class="amz-tag">Rechargeable</span>{/if}
                  {#if item.bluetooth}<span class="amz-tag">Bluetooth</span>{/if}
                </div>

                <div class="amz-price-row">
                  {#if item.priceInr}
                    <span class="amz-price-val">{formatInr(item.priceInr)}</span>
                    <span class="amz-price-unit">{item.unitLabel[lang]}</span>
                  {:else}
                    <span class="amz-price-ask">{item.unitLabel[lang]}</span>
                  {/if}
                </div>

                <p class="amz-stock">
                  <span class="amz-stock-dot" aria-hidden="true"></span>
                  {t[lang].inStock}
                </p>

                <div class="amz-card-actions">
                  {#if item.isFeaturedOffer}
                    <button type="button" class="amz-btn-primary" onclick={() => (selectedOffer = item)}>
                      {t[lang].claimBtn}
                    </button>
                  {/if}
                  <a
                    href="https://wa.me/{siteConfig.whatsappForm}?text={encodeURIComponent(
                      `Hello, I would like to know the price and trial details for ${item.brand} ${item.model} (${item.style})${item.priceInr ? ` listed at ${formatInr(item.priceInr)}` : ''} in Ludhiana.`
                    )}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class={item.isFeaturedOffer ? 'amz-btn-secondary' : 'amz-btn-primary'}
                  >
                    {t[lang].askBtn}
                  </a>
                </div>
              </div>
            </article>
          {/each}
        </div>
      {/if}

      <div class="amz-help-banner">
        <div>
          <h2>Not sure which hearing aid fits your ear &amp; budget?</h2>
          <p>Visit our clinic near ESI Hospital, Jawahar Nagar for a clinical hearing evaluation and live trial across brands.</p>
        </div>
        <div class="amz-help-actions">
          <a href="tel:{siteConfig.phoneHref}" class="amz-btn-primary">Call {siteConfig.phoneDisplay}</a>
          <a href={localizeLink('/hearing-test', lang)} class="amz-btn-secondary">Free Hearing Test</a>
        </div>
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

<style>
  .amz-page {
    padding-top: var(--nav-h);
    background: #eaeded;
    min-height: 100vh;
    padding-bottom: 3.5rem;
  }
  .amz-topbar {
    background: #121a2b;
    color: #ffffff;
    padding: 1.25rem 0;
  }
  .amz-topbar-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem;
    flex-wrap: wrap;
  }
  .amz-kicker {
    display: block;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #7cc4fa;
  }
  .amz-title {
    margin: 0.15rem 0 0;
    font-size: 1.65rem;
    font-weight: 800;
    color: #ffffff;
  }
  .amz-search-wrap {
    flex: 1 1 360px;
    max-width: 620px;
    display: flex;
    align-items: stretch;
    background: #ffffff;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.18);
  }
  .amz-search-input {
    flex: 1;
    border: none;
    outline: none;
    padding: 0.75rem 1rem;
    font-size: 0.95rem;
    color: #121a2b;
    background: #ffffff;
  }
  .amz-search-btn {
    width: 48px;
    background: #0077c8;
    color: #ffffff;
    display: grid;
    place-items: center;
  }
  .amz-search-btn svg {
    width: 20px;
    height: 20px;
  }
  .amz-subbar {
    background: #ffffff;
    border-bottom: 1px solid #d5d9d9;
    padding: 0.65rem 0;
  }
  .amz-subbar-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
  }
  .amz-result-count {
    margin: 0;
    font-size: 0.875rem;
    color: #3f4a5f;
  }
  .amz-sort-wrap {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.85rem;
    color: #3f4a5f;
  }
  .amz-sort-select {
    padding: 0.35rem 0.65rem;
    border-radius: 8px;
    border: 1px solid #c7cdd1;
    background: #f0f2f2;
    color: #121a2b;
    font-size: 0.85rem;
    font-weight: 600;
  }
  .amz-layout {
    display: grid;
    grid-template-columns: 240px minmax(0, 1fr);
    gap: 1.25rem;
    padding-top: 1.25rem;
    align-items: start;
  }
  .amz-sidebar {
    background: #ffffff;
    border: 1px solid #d5d9d9;
    border-radius: 8px;
    padding: 1.15rem;
    position: sticky;
    top: calc(var(--nav-h) + 1rem);
  }
  .amz-filter-group {
    padding-bottom: 1rem;
    margin-bottom: 1rem;
    border-bottom: 1px solid #e7e9ec;
  }
  .amz-filter-group h2 {
    font-size: 0.85rem;
    font-weight: 700;
    color: #121a2b;
    margin-bottom: 0.6rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
  .amz-filter-list {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }
  .amz-filter-opt {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    color: #3f4a5f;
    text-align: left;
    padding: 0.25rem 0;
  }
  .amz-filter-opt.active {
    color: #0077c8;
    font-weight: 700;
  }
  .amz-radio {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 1.5px solid #8892a0;
    display: inline-block;
    flex-shrink: 0;
  }
  .amz-filter-opt.active .amz-radio {
    border-color: #0077c8;
    box-shadow: inset 0 0 0 3px #ffffff;
    background: #0077c8;
  }
  .amz-style-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }
  .amz-pill {
    padding: 0.3rem 0.65rem;
    border-radius: 6px;
    border: 1px solid #c7cdd1;
    font-size: 0.8rem;
    font-weight: 600;
    color: #121a2b;
    background: #ffffff;
  }
  .amz-pill.active {
    background: #0077c8;
    border-color: #0077c8;
    color: #ffffff;
  }
  .amz-check-row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    color: #3f4a5f;
    margin-bottom: 0.4rem;
    cursor: pointer;
  }
  .amz-check-row input {
    accent-color: #0077c8;
    width: 16px;
    height: 16px;
  }
  .amz-clear-link {
    font-size: 0.85rem;
    font-weight: 600;
    color: #e52421;
    padding: 0;
  }
  .amz-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
  }
  .amz-card {
    background: #ffffff;
    border: 1px solid #d5d9d9;
    border-radius: 8px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition: box-shadow 0.16s ease, border-color 0.16s ease;
  }
  .amz-card:hover {
    border-color: #0077c8;
    box-shadow: 0 6px 18px rgba(18, 26, 43, 0.1);
  }
  .amz-card.featured {
    border-top: 3px solid #e52421;
  }
  .amz-img-well {
    position: relative;
    background: #f7f8fa;
    padding: 1.25rem;
    display: grid;
    place-items: center;
    aspect-ratio: 4 / 3;
  }
  .amz-img-well img {
    max-height: 180px;
    width: auto;
    object-fit: contain;
  }
  .amz-deal-badge {
    position: absolute;
    top: 0.75rem;
    left: 0.75rem;
    background: #e52421;
    color: #ffffff;
    font-size: 0.72rem;
    font-weight: 700;
    padding: 0.25rem 0.55rem;
    border-radius: 4px;
    letter-spacing: 0.02em;
  }
  .amz-card-body {
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    flex: 1;
  }
  .amz-brand-label {
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #0077c8;
  }
  .amz-product-title {
    font-size: 1rem;
    font-weight: 700;
    line-height: 1.3;
    color: #121a2b;
    margin: 0;
  }
  .amz-rating {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.8rem;
  }
  .amz-stars {
    color: #0077c8;
    letter-spacing: 0.06em;
  }
  .amz-rating-text {
    color: #5e6b82;
  }
  .amz-desc {
    font-size: 0.85rem;
    line-height: 1.45;
    color: #3f4a5f;
    margin: 0;
  }
  .amz-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
  }
  .amz-tag {
    font-size: 0.72rem;
    font-weight: 600;
    padding: 0.15rem 0.5rem;
    border-radius: 4px;
    background: #eef6fd;
    color: #0062a8;
  }
  .amz-price-row {
    display: flex;
    align-items: baseline;
    gap: 0.45rem;
    margin-top: 0.25rem;
  }
  .amz-price-val {
    font-size: 1.5rem;
    font-weight: 800;
    color: #121a2b;
  }
  .amz-price-unit {
    font-size: 0.78rem;
    color: #5e6b82;
  }
  .amz-price-ask {
    font-size: 1rem;
    font-weight: 700;
    color: #0077c8;
  }
  .amz-stock {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.78rem;
    font-weight: 600;
    color: #16794f;
    margin: 0 0 0.35rem;
  }
  .amz-stock-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #16794f;
  }
  .amz-card-actions {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    margin-top: auto;
  }
  .amz-btn-primary,
  .amz-btn-secondary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    padding: 0.6rem 0.9rem;
    border-radius: 999px;
    font-size: 0.875rem;
    font-weight: 700;
    text-align: center;
    transition: background 0.15s ease, border-color 0.15s ease;
  }
  .amz-btn-primary {
    background: #0077c8;
    color: #ffffff;
  }
  .amz-btn-primary:hover {
    background: #0062a8;
  }
  .amz-btn-secondary {
    background: #f0f2f2;
    color: #121a2b;
    border: 1px solid #c7cdd1;
  }
  .amz-btn-secondary:hover {
    background: #e3e6e6;
  }
  .amz-empty {
    background: #ffffff;
    border: 1px solid #d5d9d9;
    border-radius: 8px;
    padding: 3rem;
    text-align: center;
  }
  .amz-empty p {
    margin-bottom: 1rem;
    color: #3f4a5f;
  }
  .amz-help-banner {
    margin-top: 1.5rem;
    background: #ffffff;
    border: 1px solid #d5d9d9;
    border-left: 4px solid #0077c8;
    border-radius: 8px;
    padding: 1.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.25rem;
    flex-wrap: wrap;
  }
  .amz-help-banner h2 {
    font-size: 1.1rem;
    margin: 0 0 0.25rem;
    color: #121a2b;
  }
  .amz-help-banner p {
    margin: 0;
    font-size: 0.9rem;
    color: #3f4a5f;
  }
  .amz-help-actions {
    display: flex;
    gap: 0.65rem;
    flex-wrap: wrap;
  }
  .amz-help-actions .amz-btn-primary,
  .amz-help-actions .amz-btn-secondary {
    width: auto;
    padding: 0.65rem 1.25rem;
  }
  @media (max-width: 1024px) {
    .amz-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  @media (max-width: 760px) {
    .amz-layout {
      grid-template-columns: 1fr;
    }
    .amz-sidebar {
      position: static;
    }
    .amz-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
