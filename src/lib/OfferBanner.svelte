<script lang="ts">
  import { getContext } from 'svelte';
  import { localizeLink } from '$lib';
  import { siteConfig } from '$lib/siteConfig';
  import { featuredOffer, formatInr } from '$lib/hearingAidCatalog';

  interface Props {
    onclaim: () => void;
  }

  let { onclaim }: Props = $props();
  const ctx = getContext<{ lang: 'en' | 'pa' | 'hi' }>('lang');
  let lang = $derived(ctx?.lang ?? 'en');

  const waUrl = `https://wa.me/${siteConfig.whatsappForm}?text=${encodeURIComponent(
    `Hello, I want to claim the ${featuredOffer.brand} ${featuredOffer.model} (${formatInr(featuredOffer.priceInr ?? 40000)}) offer in Ludhiana.`
  )}`;

  const labels = {
    en: {
      claim: 'Claim Offer Now',
      wa: 'Claim on WhatsApp',
      catalog: 'View Catalogue & Prices',
      note: 'No advance payment required. Visit our Ludhiana clinic near ESI Hospital for a live trial.'
    },
    pa: {
      claim: 'ਆਫਰ ਬੁੱਕ ਕਰੋ',
      wa: "ਵਟਸਐਪ 'ਤੇ ਲਓ",
      catalog: 'ਕੈਟਾਲੌਗ ਅਤੇ ਕੀਮਤਾਂ ਦੇਖੋ',
      note: 'ਕੋਈ ਅਡਵਾਂਸ ਪੇਮੈਂਟ ਨਹੀਂ। ਲਾਈਵ ਟ੍ਰਾਇਲ ਲਈ ਲੁਧਿਆਣਾ ਕਲੀਨਿਕ ਆਓ।'
    },
    hi: {
      claim: 'ऑफर क्लेम करें',
      wa: 'व्हाट्सएप पर लें',
      catalog: 'कैटलॉग और कीमतें देखें',
      note: 'कोई अग्रिम भुगतान नहीं। लाइव ट्रायल के लिए लुधियाना क्लिनिक आएं।'
    }
  };
</script>

<section class="sec bg-cream" id="special-offer">
  <div class="wrap">
    <div class="offer-card fade-in">
      <div class="offer-card-media">
        <picture>
          <source srcset={featuredOffer.image.replace('.png', '.webp')} type="image/webp" />
          <img
            src={featuredOffer.image}
            alt="{featuredOffer.brand} {featuredOffer.model}"
            width="1152"
            height="864"
            loading="lazy"
          />
        </picture>
        <span class="offer-media-badge">Rechargeable</span>
      </div>

      <div class="offer-card-body">
        <span class="gold-pill">{featuredOffer.offerTag?.[lang]}</span>
        <h2 class="t-h2" style="margin:0.75rem 0 0.5rem;">
          {featuredOffer.brand} {featuredOffer.model}
        </h2>
        <div class="offer-price-row">
          <span class="offer-price">{formatInr(featuredOffer.priceInr ?? 40000)}</span>
          <span class="offer-unit">{featuredOffer.unitLabel[lang]}</span>
        </div>

        <ul class="offer-list">
          {#each featuredOffer.highlights[lang] as point}
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>{point}</span>
            </li>
          {/each}
        </ul>

        <div class="offer-actions">
          <button type="button" class="btn btn-green btn-lg" onclick={onclaim}>
            {labels[lang].claim}
          </button>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-lg">
            {labels[lang].wa}
          </a>
        </div>

        <div class="offer-foot-row">
          <p class="t-small">{labels[lang].note}</p>
          <a href={localizeLink('/catalogue', lang)} class="offer-cat-link">
            {labels[lang].catalog} &rarr;
          </a>
        </div>
      </div>
    </div>
  </div>
</section>
