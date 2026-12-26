<script lang="ts">
  import { getContext } from 'svelte';
  import { getLangUrl } from '$lib';
  import { siteConfig } from '$lib/siteConfig';

  const ctx = getContext<{ lang: 'en' | 'pa' | 'hi' }>('lang');
  let lang = $derived(ctx?.lang ?? 'en');

  const content = {
    en: {
      title: 'Privacy Policy & Medical Disclaimer',
      updated: 'Last updated: December 2026',
      sections: [
        {
          h: '1. Information We Collect',
          p: `When you submit an appointment or inquiry form on ${siteConfig.name} (${siteConfig.domain}), we collect your name, phone number, selected service, and optional message solely to respond to your inquiry and schedule consultations.`
        },
        {
          h: '2. How Your Information Is Used',
          p: `Form inquiries are delivered to our clinic email (${siteConfig.email}) via FormSubmit, and you may optionally initiate a WhatsApp message to ${siteConfig.secondaryPhoneDisplay}. We do not sell, rent, or trade your personal information with third parties.`
        },
        {
          h: '3. Online Hearing Test Disclaimer',
          p: 'Our browser-based pure-tone hearing screening test runs locally on your device. Audio responses are not stored on our servers. This self-screening tool is strictly for general awareness and is NOT a medical diagnosis or substitute for a clinical audiological evaluation (PTA, tympanometry, BERA, or OAE).'
        },
        {
          h: '4. Analytics & Cookies',
          p: 'We may use standard web analytics tools (such as Google Analytics) to understand anonymous traffic patterns and improve our website experience. You can manage cookies through your browser settings at any time.'
        },
        {
          h: '5. Contact Us',
          p: `For privacy questions or to request removal of an inquiry, contact ${siteConfig.name} at ${siteConfig.email}, call ${siteConfig.phoneDisplay}, or visit ${siteConfig.address.en}.`
        }
      ]
    },
    pa: {
      title: 'ਪਰਦੇਦਾਰੀ ਨੀਤੀ ਅਤੇ ਡਾਕਟਰੀ ਸੂਚਨਾ',
      updated: 'ਆਖਰੀ ਅੱਪਡੇਟ: ਦਸੰਬਰ 2026',
      sections: [
        {
          h: '1. ਅਸੀਂ ਕਿਹੜੀ ਜਾਣਕਾਰੀ ਇਕੱਠੀ ਕਰਦੇ ਹਾਂ',
          p: 'ਜਦੋਂ ਤੁਸੀਂ ਸਾਡੇ ਸੰਪਰਕ ਫਾਰਮ ਨੂੰ ਭਰਦੇ ਹੋ, ਅਸੀਂ ਸਿਰਫ ਤੁਹਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰਨ ਅਤੇ ਮੁਲਾਕਾਤ ਤੈਅ ਕਰਨ ਲਈ ਤੁਹਾਡਾ ਨਾਮ, ਫ਼ੋਨ ਨੰਬਰ, ਸੇਵਾ ਅਤੇ ਸੁਨੇਹਾ ਪ੍ਰਾਪਤ ਕਰਦੇ ਹਾਂ।'
        },
        {
          h: '2. ਜਾਣਕਾਰੀ ਦੀ ਵਰਤੋਂ',
          p: `ਤੁਹਾਡੀ ਪੁੱਛਗਿੱਛ ਸਾਡੀ ਈਮੇਲ (${siteConfig.email}) ਤੇ ਭੇਜੀ ਜਾਂਦੀ ਹੈ ਅਤੇ ਤੁਸੀਂ ਵਟਸਐਪ (${siteConfig.secondaryPhoneDisplay}) ਰਾਹੀਂ ਵੀ ਸਿੱਧਾ ਸੁਨੇਹਾ ਭੇਜ ਸਕਦੇ ਹੋ। ਅਸੀਂ ਤੁਹਾਡਾ ਡਾਟਾ ਕਿਸੇ ਤੀਜੀ ਧਿਰ ਨੂੰ ਨਹੀਂ ਵੇਚਦੇ।`
        },
        {
          h: '3. ਔਨਲਾਈਨ ਸੁਣਨ ਟੈਸਟ ਬਾਰੇ ਸੂਚਨਾ',
          p: 'ਸਾਡਾ ਔਨਲਾਈਨ ਸੁਣਨ ਟੈਸਟ ਸਿਰਫ ਆਮ ਜਾਗਰੂਕਤਾ ਲਈ ਹੈ। ਇਹ ਡਾਕਟਰੀ ਨਿਦਾਨ ਨਹੀਂ ਹੈ ਅਤੇ ਕਲੀਨਿਕਲ ਆਡੀਓਮੈਟਰੀ ਜਾਂਚ ਦਾ ਬਦਲ ਨਹੀਂ ਹੈ।'
        },
        {
          h: '4. ਸੰਪਰਕ ਕਰੋ',
          p: `ਕਿਸੇ ਵੀ ਸਵਾਲ ਲਈ ਸਾਨੂੰ ${siteConfig.email} 'ਤੇ ਈਮੇਲ ਕਰੋ ਜਾਂ ${siteConfig.phoneDisplay} 'ਤੇ ਕਾਲ ਕਰੋ।`
        }
      ]
    },
    hi: {
      title: 'गोपनीयता नीति और चिकित्सा अस्वीकरण',
      updated: 'अंतिम अपडेट: दिसंबर 2026',
      sections: [
        {
          h: '1. हम कौन सी जानकारी एकत्र करते हैं',
          p: 'जब आप हमारी वेबसाइट पर संपर्क फ़ॉर्म भरते हैं, तो हम केवल आपसे संपर्क करने और अपॉइंटमेंट बुक करने के लिए आपका नाम, फ़ोन नंबर, सेवा और संदेश प्राप्त करते हैं।'
        },
        {
          h: '2. जानकारी का उपयोग',
          p: `आपका अनुरोध हमारी ईमेल (${siteConfig.email}) पर भेजा जाता है, और आप वैकल्पिक रूप से व्हाट्सएप (${siteConfig.secondaryPhoneDisplay}) के माध्यम से भी संदेश भेज सकते हैं। हम आपका व्यक्तिगत डेटा किसी तीसरे पक्ष को नहीं बेचते।`
        },
        {
          h: '3. ऑनलाइन श्रवण परीक्षण अस्वीकरण',
          p: 'हमारा ब्राउज़र-आधारित ऑनलाइन हियरिंग टेस्ट केवल सामान्य जागरूकता के लिए है। यह कोई चिकित्सीय निदान नहीं है और न ही क्लिनिकल ऑडियोमेट्री जांच का विकल्प है।'
        },
        {
          h: '4. संपर्क करें',
          p: `किसी भी प्रश्न के लिए ${siteConfig.email} पर ईमेल करें या ${siteConfig.phoneDisplay} पर कॉल करें।`
        }
      ]
    }
  };
</script>

<svelte:head>
  <title>{content[lang].title} | {siteConfig.name}</title>
  <meta name="description" content="Privacy Policy and online hearing test medical disclaimer for SRI Speech & Hearing Aid Centre, Ludhiana." />
  {@html `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${siteConfig.domain}${getLangUrl('/', lang)}` },
      { "@type": "ListItem", "position": 2, "name": content[lang].title, "item": `${siteConfig.domain}${getLangUrl('/privacy-policy', lang)}` }
    ]
  })}<\/script>`}
</svelte:head>

<section class="sec" style="padding-top: calc(var(--nav-h) + 3rem); min-height: 70vh;">
  <div class="wrap" style="max-width: 800px;">
    <p class="t-label">Legal &amp; Trust</p>
    <h1 class="t-h2" style="margin: 0.75rem 0 0.5rem;">{content[lang].title}</h1>
    <p class="t-small" style="margin-bottom: 2rem;">{content[lang].updated}</p>

    <div class="card" style="padding: clamp(1.5rem, 4vw, 2.5rem); display: flex; flex-direction: column; gap: 1.75rem;">
      {#each content[lang].sections as s}
        <div>
          <h2 class="t-h3" style="margin-bottom: 0.5rem;">{s.h}</h2>
          <p class="t-body">{s.p}</p>
        </div>
      {/each}
    </div>
  </div>
</section>
