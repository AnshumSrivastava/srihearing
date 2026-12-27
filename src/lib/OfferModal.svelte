<script lang="ts">
  import { getContext } from 'svelte';
  import { localizeLink } from '$lib';
  import { siteConfig } from '$lib/siteConfig';
  import { featuredOffer, formatInr } from '$lib/hearingAidCatalog';

  interface Props {
    open: boolean;
    onclose: () => void;
    offerName?: string;
    offerPrice?: number | null;
  }

  let {
    open,
    onclose,
    offerPrice = featuredOffer.priceInr
  }: Props = $props();

  const ctx = getContext<{ lang: 'en' | 'pa' | 'hi' }>('lang');
  let lang = $derived(ctx?.lang ?? 'en');

  let waUrl = $derived(
    `https://wa.me/${siteConfig.whatsappForm}?text=${encodeURIComponent(
      `Hello, I would like to know more about Auditron, Hansaton & Signia hearing aids at SRI Speech & Hearing Aid Centre, Ludhiana.`
    )}`
  );

  let catalogueHref = $derived(localizeLink('/catalogue', lang));
  let formattedPrice = $derived(formatInr(offerPrice ?? 40000));

  const t = {
    en: {
      badge: 'AUTHORISED BRANDS',
      titleStart: 'Find the right',
      titleAccent: 'hearing aid',
      titleEnd: 'for you',
      sub: 'Explore trusted hearing technology with a free hearing check and live trial at SRI Speech & Hearing Aid Centre, Ludhiana.',
      brands: [
        { id: 'auditron', name: 'Auditron', tag: 'Rechargeable options' },
        { id: 'hansaton', name: 'HANSATON', tag: 'German heritage' },
        { id: 'signia', name: 'signia', tag: 'Bluetooth connectivity' }
      ],
      pricePrefix: 'Hearing aid solutions from',
      chatWa: 'Chat on WhatsApp',
      viewMore: 'View More Info — Hearing Aids Brochure',
      perks: ['Free hearing check', 'Live product trial', 'Personal guidance'],
      close: 'Close popup'
    },
    pa: {
      badge: 'ਅਧਿਕਾਰਤ ਬ੍ਰਾਂਡ',
      titleStart: 'ਆਪਣੇ ਲਈ ਸਹੀ',
      titleAccent: 'ਹੀਅਰਿੰਗ ਏਡ',
      titleEnd: 'ਚੁਣੋ',
      sub: 'ਮੁਫ਼ਤ ਸੁਣਨ ਜਾਂਚ ਅਤੇ ਲਾਈਵ ਟ੍ਰਾਇਲ ਲਈ SRI ਸਪੀਚ ਐਂਡ ਹੀਅਰਿੰਗ ਏਡ ਸੈਂਟਰ, ਲੁਧਿਆਣਾ ਆਓ।',
      brands: [
        { id: 'auditron', name: 'Auditron', tag: 'ਰਿਚਾਰਜਯੋਗ ਵਿਕਲਪ' },
        { id: 'hansaton', name: 'HANSATON', tag: 'ਜਰਮਨ ਵਿਰਾਸਤ' },
        { id: 'signia', name: 'signia', tag: 'ਬਲੂਟੁੱਥ ਕਨੈਕਟੀਵਿਟੀ' }
      ],
      pricePrefix: 'ਹੀਅਰਿੰਗ ਏਡ ਸ਼ੁਰੂ',
      chatWa: "ਵਟਸਐਪ 'ਤੇ ਗੱਲ ਕਰੋ",
      viewMore: 'ਹੋਰ ਜਾਣਕਾਰੀ — ਬ੍ਰੋਸ਼ਰ ਦੇਖੋ',
      perks: ['ਮੁਫ਼ਤ ਸੁਣਨ ਜਾਂਚ', 'ਲਾਈਵ ਟ੍ਰਾਇਲ', 'ਨਿੱਜੀ ਮਾਰਗਦਰਸ਼ਨ'],
      close: 'ਪੌਪਅੱਪ ਬੰਦ ਕਰੋ'
    },
    hi: {
      badge: 'अधिकृत ब्रांड',
      titleStart: 'अपने लिए सही',
      titleAccent: 'हियरिंग एड',
      titleEnd: 'चुनें',
      sub: 'मुफ्त श्रवण जांच और लाइव ट्रायल के लिए SRI स्पीच एंड हियरिंग एड सेंटर, लुधियाना आएं।',
      brands: [
        { id: 'auditron', name: 'Auditron', tag: 'रिचार्जेबल विकल्प' },
        { id: 'hansaton', name: 'HANSATON', tag: 'जर्मन तकनीक' },
        { id: 'signia', name: 'signia', tag: 'ब्लूटूथ कनेक्टिविटी' }
      ],
      pricePrefix: 'हियरिंग एड समाधान शुरू',
      chatWa: 'व्हाट्सएप पर चैट करें',
      viewMore: 'अधिक जानकारी — ब्रोशर देखें',
      perks: ['मुफ्त श्रवण जांच', 'लाइव ट्रायल', 'व्यक्तिगत मार्गदर्शन'],
      close: 'पॉपअप बंद करें'
    }
  };

  function handleClose() {
    onclose();
  }
</script>

{#if open}
  <div
    class="offer-overlay"
    onclick={handleClose}
    onkeydown={(e) => { if (e.key === 'Escape') handleClose(); }}
    role="button"
    tabindex="0"
    aria-label={t[lang].close}
  >
    <div
      class="ha-popup"
      onclick={(e) => e.stopPropagation()}
      onkeydown={(e) => e.stopPropagation()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="offer-modal-title"
      tabindex="-1"
    >
      <!-- Decorative background glows & arcs -->
      <div class="ha-popup-glow-tr" aria-hidden="true"></div>
      <div class="ha-popup-glow-br" aria-hidden="true"></div>
      <div class="ha-popup-arc-1" aria-hidden="true"></div>
      <div class="ha-popup-arc-2" aria-hidden="true"></div>

      <button type="button" class="ha-popup-close" onclick={handleClose} aria-label={t[lang].close}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      <div class="ha-popup-content">
        <div class="ha-popup-hero">
          <div class="ha-popup-hero-text">
            <div class="ha-popup-badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 12 11 14 15 10" />
              </svg>
              <span>{t[lang].badge}</span>
            </div>

            <h2 id="offer-modal-title" class="ha-popup-title">
              {t[lang].titleStart}<br />
              <span class="ha-popup-title-accent">{t[lang].titleAccent}</span> {t[lang].titleEnd}
            </h2>

            <p class="ha-popup-sub">{t[lang].sub}</p>
            <div class="ha-popup-accent-line" aria-hidden="true"></div>
          </div>

          <div class="ha-popup-hero-img">
            <picture>
              <source srcset="/images/hearing_aid.webp" type="image/webp" />
              <img src="/images/hearing_aid.png" alt="Rechargeable digital hearing aid" width="220" height="165" />
            </picture>
          </div>
        </div>

        <div class="ha-popup-brands" role="list" aria-label="Authorised hearing aid brands">
          {#each t[lang].brands as brand}
            <div class="ha-brand-card" role="listitem">
              <div class="ha-brand-logo-row">
                {#if brand.id === 'auditron'}
                  <svg class="ha-brand-mark" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                    <path d="M14 4L4 23h4.6l2.4-4.8h6l2.4 4.8H24L14 4zm0 6.8l2 4.2h-4l2-4.2z" fill="#3B82F6" />
                  </svg>
                  <span class="ha-brand-name ha-brand-name-auditron">{brand.name}</span>
                {:else if brand.id === 'hansaton'}
                  <svg class="ha-brand-mark" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                    <ellipse cx="14" cy="14" rx="12" ry="9" fill="#ffffff" />
                    <path d="M10.2 9h2.5v3.9h2.6V9h2.5v10h-2.5v-3.9h-2.6V19h-2.5V9z" fill="#12101d" />
                  </svg>
                  <span class="ha-brand-name ha-brand-name-hansaton">{brand.name}</span>
                {:else}
                  <svg class="ha-brand-mark" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                    <circle cx="14" cy="14" r="11" fill="#E62229" />
                    <path d="M15.8 8.8c-1.8 0-3 1.2-3 2.9 0 1.4.4 2.1.4 3.1 0 1.3-.9 2.3-2.5 2.4v2c2.8-.1 4.6-1.8 4.6-4.2 0-1.1-.4-1.8-.4-2.8 0-.9.5-1.5 1.3-1.6v-1.8h-.4z" fill="#ffffff" />
                  </svg>
                  <span class="ha-brand-name ha-brand-name-signia">{brand.name}</span>
                {/if}
              </div>
              <span class="ha-brand-tag">{brand.tag}</span>
            </div>
          {/each}
        </div>

        <div class="ha-popup-price-bar">
          <svg class="ha-price-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
            <line x1="7" y1="7" x2="7.01" y2="7" />
          </svg>
          <span class="ha-price-divider" aria-hidden="true"></span>
          <span class="ha-price-label">{t[lang].pricePrefix}</span>
          <span class="ha-price-value">{formattedPrice}</span>
        </div>

        <div class="ha-popup-actions">
          <a href={waUrl} target="_blank" rel="noopener noreferrer" class="ha-btn-wa">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="ha-btn-wa-icon">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            <span>{t[lang].chatWa}</span>
            <span class="ha-btn-wa-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
          </a>

          <a href={catalogueHref} onclick={handleClose} class="ha-btn-secondary">
            <span>{t[lang].viewMore}</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <div class="ha-popup-perks">
          {#each t[lang].perks as perk, i}
            {#if i > 0}
              <span class="ha-perk-sep" aria-hidden="true"></span>
            {/if}
            <div class="ha-perk-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9.5" />
                <polyline points="8.5 12.5 10.8 14.8 15.5 9.8" />
              </svg>
              <span>{perk}</span>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
{/if}
