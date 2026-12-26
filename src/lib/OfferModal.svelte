<script lang="ts">
  import { getContext } from 'svelte';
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
    offerName = `${featuredOffer.brand} ${featuredOffer.model}`,
    offerPrice = featuredOffer.priceInr
  }: Props = $props();

  const ctx = getContext<{ lang: 'en' | 'pa' | 'hi' }>('lang');
  let lang = $derived(ctx?.lang ?? 'en');

  let name = $state('');
  let phone = $state('');
  let submitting = $state(false);
  let submitted = $state(false);
  let submitError = $state(false);

  let priceLabel = $derived(offerPrice ? formatInr(offerPrice) : 'Special Price');
  let waUrl = $derived(
    `https://wa.me/${siteConfig.whatsappForm}?text=${encodeURIComponent(
      `Hello, I would like to claim/inquire about the ${offerName} (${priceLabel}) offer at SRI Speech & Hearing Aid Centre, Ludhiana.` +
        (name ? `\nName: ${name}` : '') +
        (phone ? `\nPhone: ${phone}` : '')
    )}`
  );

  const t = {
    en: {
      badge: 'Clinic Offer',
      title: 'Claim Your Trial & Offer',
      sub: 'No advance payment required. Reserve your free hearing check and live trial in Ludhiana.',
      name: 'Your Name',
      phone: 'Phone / WhatsApp Number',
      submit: 'Request Callback',
      sending: 'Sending...',
      orWa: 'Claim Instantly on WhatsApp',
      doneTitle: 'Offer Reserved!',
      doneBody: `We sent your request to ${siteConfig.email}. For an instant confirmation, tap WhatsApp below.`,
      errBody: 'Could not send automatically right now. Tap WhatsApp below to claim instantly.',
      close: 'Close offer modal'
    },
    pa: {
      badge: 'ਕਲੀਨਿਕ ਆਫਰ',
      title: 'ਆਪਣਾ ਟ੍ਰਾਇਲ ਅਤੇ ਆਫਰ ਬੁੱਕ ਕਰੋ',
      sub: 'ਕੋਈ ਅਡਵਾਂਸ ਪੇਮੈਂਟ ਨਹੀਂ। ਲੁਧਿਆਣਾ ਵਿੱਚ ਮੁਫ਼ਤ ਸੁਣਨ ਜਾਂਚ ਅਤੇ ਲਾਈਵ ਟ੍ਰਾਇਲ ਬੁੱਕ ਕਰੋ।',
      name: 'ਤੁਹਾਡਾ ਨਾਮ',
      phone: 'ਫ਼ੋਨ / ਵਟਸਐਪ ਨੰਬਰ',
      submit: 'ਕਾਲਬੈਕ ਦੀ ਬੇਨਤੀ ਕਰੋ',
      sending: 'ਭੇਜਿਆ ਜਾ ਰਿਹਾ ਹੈ...',
      orWa: "ਵਟਸਐਪ 'ਤੇ ਤੁਰੰਤ ਬੁੱਕ ਕਰੋ",
      doneTitle: 'ਆਫਰ ਰਿਜ਼ਰਵ ਹੋ ਗਿਆ!',
      doneBody: `ਤੁਹਾਡੀ ਬੇਨਤੀ ${siteConfig.email} ਤੇ ਭੇਜੀ ਗਈ ਹੈ। ਤੁਰੰਤ ਪੁਸ਼ਟੀ ਲਈ ਵਟਸਐਪ ਵਰਤੋ।`,
      errBody: 'ਕਿਰਪਾ ਕਰਕੇ ਤੁਰੰਤ ਪੁਸ਼ਟੀ ਲਈ ਹੇਠਾਂ ਵਟਸਐਪ ਬਟਨ ਦਬਾਓ।',
      close: 'ਆਫਰ ਵਿੰਡੋ ਬੰਦ ਕਰੋ'
    },
    hi: {
      badge: 'क्लिनिक ऑफर',
      title: 'अपना ट्रायल और ऑफर बुक करें',
      sub: 'कोई अग्रिम भुगतान नहीं। लुधियाना में मुफ्त श्रवण जांच और लाइव ट्रायल बुक करें।',
      name: 'आपका नाम',
      phone: 'फ़ोन / व्हाट्सएप नंबर',
      submit: 'कॉलबैक का अनुरोध करें',
      sending: 'भेजा जा रहा है...',
      orWa: 'व्हाट्सएप पर तुरंत क्लेम करें',
      doneTitle: 'ऑफर आरक्षित!',
      doneBody: `आपका अनुरोध ${siteConfig.email} पर भेजा गया है। तुरंत पुष्टि के लिए नीचे व्हाट्सएप पर टैप करें।`,
      errBody: 'अभी स्वचालित भेजना संभव नहीं हुआ। कृपया तुरंत क्लेम करने के लिए व्हाट्सएप टैप करें।',
      close: 'ऑफर विंडो बंद करें'
    }
  };

  async function handleClaim(e: SubmitEvent) {
    e.preventDefault();
    submitting = true;
    submitError = false;
    try {
      const res = await fetch(siteConfig.formSubmitUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          offer: `${offerName} — ${priceLabel}`,
          _subject: `OFFER CLAIM: ${offerName} (${priceLabel}) — ${name}`,
          _template: 'table',
          _captcha: 'false'
        })
      });
      if (!res.ok) throw new Error('Failed');
      submitted = true;
    } catch {
      submitError = true;
      submitted = true;
    } finally {
      submitting = false;
    }
  }

  function handleClose() {
    submitted = false;
    submitError = false;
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
      class="offer-modal"
      onclick={(e) => e.stopPropagation()}
      onkeydown={(e) => e.stopPropagation()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="offer-modal-title"
      tabindex="-1"
    >
      <button type="button" class="offer-modal-close" onclick={handleClose} aria-label={t[lang].close}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      <span class="gold-pill">{t[lang].badge}</span>
      <h2 id="offer-modal-title" class="t-h2" style="font-size:1.65rem; margin:0.65rem 0 0.25rem;">
        {offerName}
      </h2>
      {#if offerPrice}
        <p class="offer-modal-price">{formatInr(offerPrice)}</p>
      {/if}
      <p class="t-body" style="margin-bottom:1.25rem;">{t[lang].sub}</p>

      <div aria-live="polite">
        {#if submitted}
          <div class="offer-modal-done" role="status">
            <h3 class="t-h3" style="margin-bottom:0.4rem;">{submitError ? 'Almost Done' : t[lang].doneTitle}</h3>
            <p class="t-body" style="margin-bottom:1.25rem;">{submitError ? t[lang].errBody : t[lang].doneBody}</p>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" class="btn btn-green btn-full">{t[lang].orWa}</a>
          </div>
        {:else}
          <form onsubmit={handleClaim} class="contact-form" style="gap:1rem;">
            <div class="form-group">
              <label for="offer-name">{t[lang].name}</label>
              <input id="offer-name" type="text" autocomplete="name" required bind:value={name} placeholder="Full Name" />
            </div>
            <div class="form-group">
              <label for="offer-phone">{t[lang].phone}</label>
              <input id="offer-phone" type="tel" autocomplete="tel" required bind:value={phone} placeholder="+91 XXXXX XXXXX" />
            </div>
            <button type="submit" class="btn btn-green btn-full" disabled={submitting}>
              {submitting ? t[lang].sending : t[lang].submit}
            </button>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-full">
              {t[lang].orWa}
            </a>
          </form>
        {/if}
      </div>
    </div>
  </div>
{/if}
