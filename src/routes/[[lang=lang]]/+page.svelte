<script lang="ts">
  import { onMount, getContext } from 'svelte';
  import { localizeLink } from '$lib';
  import { siteConfig, socialLinksList } from '$lib/siteConfig';
  import OfferBanner from '$lib/OfferBanner.svelte';
  const ctx = getContext<{ lang: 'en' | 'pa' | 'hi' }>('lang');
  const offerCtx = getContext<{ open: () => void }>('offer');
  let lang = $derived(ctx?.lang ?? 'en');

  const seo = {
    en: {
      title: "Best Hearing Aid Centre Ludhiana | SRI Speech & Hearing Aid Centre Punjab",
      desc: "Looking for the best hearing aid clinic in Ludhiana, Punjab? SRI Speech & Hearing Aid Centre offers rechargeable & CIC hearing aids, professional audiological evaluations (PTA), and speech therapy. Visit us near ESI Hospital, Jawahar Nagar, Ludhiana 141001.",
      ogTitle: "Best Hearing Aid Centre Ludhiana | SRI Speech & Hearing Clinic Punjab",
      ogDesc: "Advanced rechargeable & digital hearing aids, PTA testing, and speech therapy in Ludhiana, Punjab. Open Mon–Sat 10–7, Sun 11–2."
    },
    pa: {
      title: "ਲੁਧਿਆਣਾ ਵਿੱਚ ਸਭ ਤੋਂ ਵਧੀਆ ਹੀਅਰਿੰਗ ਏਡ ਸੈਂਟਰ | SRI Speech & Hearing Centre Punjab",
      desc: "ਕੀ ਤੁਸੀਂ ਲੁਧਿਆਣਾ, ਪੰਜਾਬ ਵਿੱਚ ਸਭ ਤੋਂ ਵਧੀਆ ਹੀਅਰਿੰਗ ਏਡ ਕਲੀਨਿਕ ਲੱਭ ਰਹੇ ਹੋ? SRI Speech & Hearing Aid Centre ਰੀਚਾਰਜਯੋਗ ਅਤੇ ਡਿਜੀਟਲ ਹੀਅਰਿੰਗ ਏਡ, ਸੁਣਨ ਟੈਸਟ ਅਤੇ ਸਪੀਚ ਥੈਰੇਪੀ ਦੀ ਪੇਸ਼ਕਸ਼ ਕਰਦਾ ਹੈ।",
      ogTitle: "ਲੁਧਿਆਣਾ ਵਿੱਚ ਸਭ ਤੋਂ ਵਧੀਆ ਹੀਅਰਿੰਗ ਏਡ ਸੈਂਟਰ | SRI Speech & Hearing",
      ogDesc: "ਲੁਧਿਆਣਾ, ਪੰਜਾਬ ਵਿੱਚ ਮਾਹਿਰ ਆਡੀਓਲੌਜੀਕਲ ਮੁਲਾਂਕਣ, ਰੀਚਾਰਜਯੋਗ ਹੀਅਰਿੰਗ ਏਡ ਅਤੇ ਬੋਲਣ ਦੀ ਥੈਰੇਪੀ। ਅੱਜ ਹੀ ਮੁਲਾਕਾਤ ਬੁੱਕ ਕਰੋ।"
    },
    hi: {
      title: "लुधियाना में सबसे अच्छा हियरिंग एड सेंटर | SRI Speech & Hearing Centre Punjab",
      desc: "क्या आप लुधियाना, पंजाब में सबसे अच्छा हियरिंग एड क्लीनिक ढूंढ रहे हैं? SRI Speech & Hearing Aid Centre रिचार्जेबल और डिजिटल हियरिंग एड, ऑडियोमेट्री (सुनाई जांच) और स्पीच थेरेपी प्रदान करता है।",
      ogTitle: "लुधियाना में सबसे अच्छा हियरिंग एड सेंटर | SRI Speech & Hearing Clinic",
      ogDesc: "लुधियाना, पंजाब में विशेषज्ञ ऑडियोलॉजिकल मूल्यांकन, रिचार्जेबल हियरिंग एड और बच्चों की स्पीच थेरेपी। अपॉइंटमेंट बुक करें।"
    }
  };

  const h = {
    en: {
      badge: 'Trusted Clinic in Ludhiana',
      h1: 'Rediscover the',
      h2: 'Joy of Sound',
      desc: 'Expert audiological evaluations, advanced rechargeable hearing aids, and compassionate speech therapy for children and adults — all under one roof.',
      cta1: 'Book Appointment',
      cta2: 'Our Services',
      stats: [['2000+', 'Happy Patients'], ['25+', 'Years Experience'], ['100%', 'Personalised Care']],
      trust: ['4.8★ Rated Locally', 'Free Hearing Aid Trial', 'Open Sundays (11–2 PM)', 'EN / PA / HI Care']
    },
    pa: {
      badge: 'ਲੁਧਿਆਣਾ ਦਾ ਭਰੋਸੇਮੰਦ ਕਲੀਨਿਕ',
      h1: 'ਆਵਾਜ਼ ਦੀ',
      h2: 'ਖੁਸ਼ੀ ਮੁੜ ਪਾਓ',
      desc: 'ਲੁਧਿਆਣਾ ਵਿੱਚ ਮਾਹਿਰ ਆਡੀਓਲੌਜੀਕਲ ਮੁਲਾਂਕਣ, ਆਧੁਨਿਕ ਹੀਅਰਿੰਗ ਏਡ ਅਤੇ ਬੋਲਣ ਦੀ ਥੈਰੇਪੀ।',
      cta1: 'ਮੁਲਾਕਾਤ ਬੁੱਕ ਕਰੋ',
      cta2: 'ਸੇਵਾਵਾਂ',
      stats: [['2000+', 'ਖੁਸ਼ ਮਰੀਜ਼'], ['25+', 'ਸਾਲਾਂ ਦਾ ਤਜਰਬਾ'], ['100%', 'ਨਿੱਜੀ ਦੇਖਭਾਲ']],
      trust: ['4.8★ ਰੇਟਿੰਗ', 'ਮੁਫ਼ਤ ਟ੍ਰਾਇਲ', 'ਐਤਵਾਰ ਖੁੱਲ੍ਹਾ (11–2 PM)', 'ਪੰਜਾਬੀ / ਹਿੰਦੀ / ਅੰਗਰੇਜ਼ੀ']
    },
    hi: {
      badge: 'लुधियाना का विश्वसनीय क्लिनिक',
      h1: 'ध्वनि का',
      h2: 'आनंद पुनः खोजें',
      desc: 'ऑडियोलॉजिकल मूल्यांकन, रिचार्जेबल हियरिंग एड और स्पीच थेरेपी — सब एक छत के नीचे।',
      cta1: 'अपॉइंटमेंट बुक करें',
      cta2: 'सेवाएं',
      stats: [['2000+', 'खुश मरीज़'], ['25+', 'वर्ष अनुभव'], ['100%', 'व्यक्तिगत देखभाल']],
      trust: ['4.8★ स्थानीय रेटिंग', 'मुफ्त ट्रायल', 'रविवार खुला (11–2 PM)', 'हिंदी / पंजाबी / अंग्रेज़ी']
    }
  };

  const svcs = [
    {
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
      t: 'Hearing Aids', tp: 'ਹੀਅਰਿੰਗ ਏਡ', th: 'हियरिंग एड',
      d: 'Rechargeable & CIC digital hearing aids. Trial available on all brands.',
      href: '/hearing-aids-ludhiana'
    },
    {
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
      t: 'Speech Therapy', tp: 'ਬੋਲਣ ਦੀ ਥੈਰੇਪੀ', th: 'स्पीच थेरेपी',
      d: 'Play-based therapy for children with delayed speech and articulation disorders.',
      href: '/speech-therapy-ludhiana'
    },
    {
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>',
      t: 'Voice Therapy', tp: 'ਆਵਾਜ਼ ਥੈਰੇਪੀ', th: 'वॉइस थेरेपी',
      d: 'Treatment for hoarseness, vocal nodules, and professional voice care.',
      href: '/services#voice'
    },
    {
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
      t: 'Audiological Tests', tp: 'ਆਡੀਓਮੈਟਰੀ', th: 'ऑडियोमेट्री',
      d: 'PTA, speech audiometry, tympanometry — comprehensive hearing assessments.',
      href: '/audiometry-test-ludhiana'
    }
  ];

  const why = [
    { n: '01', t: 'Certified Specialists', d: 'Experienced professionals in audiology, hearing aid fitting, and speech-language therapy.' },
    { n: '02', t: 'Latest Technology', d: 'Rechargeable, CIC, and BTE hearing aids from leading international brands.' },
    { n: '03', t: 'Trilingual Care', d: 'We speak Punjabi, Hindi, and English — feel at home in every consultation.' },
    { n: '04', t: 'Affordable Pricing', d: 'Transparent pricing with no hidden fees. Trial periods on all hearing aids.' }
  ];

  const pathways = {
    en: {
      label: 'For Every Age & Need',
      title: 'Find the Right Care for You',
      sub: 'Simple, clear starting points for seniors, parents, hard-of-hearing visitors, and young adults.',
      items: [
        {
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
          t: 'Older Adults & Seniors',
          d: 'Calm, patient hearing checks, rechargeable aids with no tiny batteries, and live trials before buying.',
          cta: 'Explore Hearing Aids',
          href: '/hearing-aids-ludhiana'
        },
        {
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
          t: 'Parents & Children',
          d: 'Friendly, play-based speech therapy for late talking, pronunciation, and stuttering in EN, PA & HI.',
          cta: 'Speech Therapy Guide',
          href: '/speech-therapy-ludhiana'
        },
        {
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
          t: 'Hard of Hearing / Text-First',
          d: 'Prefer typing over calling? Book appointments directly by WhatsApp text or email — no phone call needed.',
          cta: 'Message Us Instead',
          href: '/#contact'
        },
        {
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>',
          t: 'Youth & Professionals',
          d: 'Quick online hearing self-check, voice care for teachers, and confidence-focused fluency support.',
          cta: 'Try Free Hearing Test',
          href: '/hearing-test'
        }
      ]
    },
    pa: {
      label: 'ਹਰ ਉਮਰ ਅਤੇ ਲੋੜ ਲਈ',
      title: 'ਆਪਣੇ ਲਈ ਸਹੀ ਸੇਵਾ ਚੁਣੋ',
      sub: 'ਬਜ਼ੁਰਗਾਂ, ਮਾਪਿਆਂ, ਸੁਣਨ ਵਿੱਚ ਮੁਸ਼ਕਲ ਵਾਲੇ ਮਰੀਜ਼ਾਂ ਅਤੇ ਨੌਜਵਾਨਾਂ ਲਈ ਆਸਾਨ ਰਸਤੇ।',
      items: [
        {
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
          t: 'ਬਜ਼ੁਰਗਾਂ ਲਈ ਦੇਖਭਾਲ',
          d: 'ਆਰਾਮਦਾਇਕ ਸੁਣਨ ਜਾਂਚ, ਰਿਚਾਰਜਯੋਗ ਹੀਅਰਿੰਗ ਏਡਜ਼ (ਛੋਟੀਆਂ ਬੈਟਰੀਆਂ ਤੋਂ ਬਿਨਾਂ) ਅਤੇ ਲਾਈਵ ਟ੍ਰਾਇਲ।',
          cta: 'ਹੀਅਰਿੰਗ ਏਡਜ਼ ਦੇਖੋ',
          href: '/hearing-aids-ludhiana'
        },
        {
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
          t: 'ਮਾਪੇ ਅਤੇ ਬੱਚੇ',
          d: 'ਦੇਰ ਨਾਲ ਬੋਲਣ, ਉਚਾਰਨ ਅਤੇ ਹਕਲਾਹਟ ਲਈ ਖੇਡ-ਅਧਾਰਿਤ ਸਪੀਚ ਥੈਰੇਪੀ।',
          cta: 'ਸਪੀਚ ਥੈਰੇਪੀ ਜਾਣੋ',
          href: '/speech-therapy-ludhiana'
        },
        {
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
          t: 'ਲਿਖ ਕੇ ਬੁਕਿੰਗ (Text-First)',
          d: 'ਫ਼ੋਨ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ — ਵਟਸਐਪ ਮੈਸੇਜ ਜਾਂ ਈਮੇਲ ਰਾਹੀਂ ਸਿੱਧਾ ਅਪਾਇੰਟਮੈਂਟ ਬੁੱਕ ਕਰੋ।',
          cta: 'ਮੈਸੇਜ ਭੇਜੋ',
          href: '/#contact'
        },
        {
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>',
          t: 'ਨੌਜਵਾਨ ਅਤੇ ਅਧਿਆਪਕ',
          d: 'ਮੁਫ਼ਤ ਔਨਲਾਈਨ ਸੁਣਨ ਜਾਂਚ, ਆਵਾਜ਼ ਦੀ ਦੇਖਭਾਲ ਅਤੇ ਆਤਮਵਿਸ਼ਵਾਸ ਲਈ ਸਹਾਇਤਾ।',
          cta: 'ਔਨਲਾਈਨ ਟੈਸਟ ਕਰੋ',
          href: '/hearing-test'
        }
      ]
    },
    hi: {
      label: 'हर उम्र और ज़रूरत के लिए',
      title: 'अपने लिए सही सेवा चुनें',
      sub: 'बुज़ुर्गों, माता-पिता, कम सुनने वाले आगंतुकों और युवाओं के लिए सरल शुरुआत।',
      items: [
        {
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
          t: 'बुज़ुर्गों के लिए देखभाल',
          d: 'शांतिपूर्ण श्रवण जांच, रिचार्जेबल हियरिंग एड्स (छोटी बैटरी के बिना) और लाइव ट्रायल।',
          cta: 'हियरिंग एड्स देखें',
          href: '/hearing-aids-ludhiana'
        },
        {
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
          t: 'माता-पिता और बच्चे',
          d: 'देर से बोलने, उच्चारण और हकलाहट के लिए खेल-आधारित स्पीच थेरेपी।',
          cta: 'स्पीच थेरेपी जानें',
          href: '/speech-therapy-ludhiana'
        },
        {
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
          t: 'लिखकर बुकिंग (Text-First)',
          d: 'कॉल करने की ज़रूरत नहीं — सीधे व्हाट्सएप मैसेज या ईमेल से अपॉइंटमेंट बुक करें।',
          cta: 'संदेश भेजें',
          href: '/#contact'
        },
        {
          icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>',
          t: 'युवा और शिक्षक',
          d: 'मुफ्त ऑनलाइन श्रवण जांच, आवाज़ की देखभाल और आत्मविश्वास बढ़ाने वाली थेरेपी।',
          cta: 'ऑनलाइन टेस्ट करें',
          href: '/hearing-test'
        }
      ]
    }
  };

  const visitSteps = {
    en: {
      label: 'Simple 3-Step Process',
      title: 'How Your Visit Works',
      sub: 'No pressure, no confusion — just clear guidance at every step.',
      steps: [
        { n: '1', t: 'Book or Walk In', d: 'Call, WhatsApp, or visit us Mon–Sat (10–7 PM) & Sunday (11–2 PM).' },
        { n: '2', t: 'Hearing Check & Live Trial', d: 'Complete hearing evaluation plus try leading brands comfortably in real life.' },
        { n: '3', t: 'Custom Fitting & Support', d: 'Precision programming, clear care tips, and follow-up tuning in EN, PA & HI.' }
      ]
    },
    pa: {
      label: 'ਆਸਾਨ 3 ਕਦਮ',
      title: 'ਤੁਹਾਡੀ ਵਿਜ਼ਿਟ ਕਿਵੇਂ ਹੁੰਦੀ ਹੈ',
      sub: 'ਕੋਈ ਦਬਾਅ ਨਹੀਂ — ਹਰ ਕਦਮ ਤੇ ਸਾਫ਼ ਅਤੇ ਦੋਸਤਾਨਾ ਸਲਾਹ।',
      steps: [
        { n: '1', t: 'ਬੁੱਕ ਕਰੋ ਜਾਂ ਸਿੱਧਾ ਆਓ', d: 'ਕਾਲ, ਵਟਸਐਪ ਕਰੋ ਜਾਂ ਸੋਮ–ਸ਼ਨੀ (10–7) ਅਤੇ ਐਤਵਾਰ (11–2) ਆਓ।' },
        { n: '2', t: 'ਸੁਣਨ ਜਾਂਚ ਅਤੇ ਲਾਈਵ ਟ੍ਰਾਇਲ', d: 'ਮੁਕੰਮਲ ਜਾਂਚ ਅਤੇ ਪ੍ਰਮੁੱਖ ਬ੍ਰਾਂਡਾਂ ਦਾ ਲਾਈਵ ਅਨੁਭਵ।' },
        { n: '3', t: 'ਫਿਟਿੰਗ ਅਤੇ ਲੰਬੇ ਸਮੇਂ ਦੀ ਸਹਾਇਤਾ', d: 'ਸਹੀ ਪ੍ਰੋਗਰਾਮਿੰਗ ਅਤੇ ਫਾਲੋ-ਅੱਪ ਸੇਵਾ।' }
      ]
    },
    hi: {
      label: 'आसान 3 चरण',
      title: 'आपकी विज़िट कैसे होती है',
      sub: 'कोई दबाव नहीं — हर कदम पर स्पष्ट और भरोसेमंद मार्गदर्शन।',
      steps: [
        { n: '1', t: 'बुक करें या सीधे आएं', d: 'कॉल, व्हाट्सएप करें या सोम–शनि (10–7) और रविवार (11–2) आएं।' },
        { n: '2', t: 'श्रवण जांच और लाइव ट्रायल', d: 'संपूर्ण जांच और प्रमुख ब्रांड्स का आरामदायक ट्रायल।' },
        { n: '3', t: 'फिटिंग और निरंतर सहायता', d: 'सटीक प्रोग्रामिंग और फॉलो-अप देखभाल।' }
      ]
    }
  };

  const serviceAreas = [
    'Model Gram', 'Jawahar Nagar', 'Kochar Market', 'Sarabha Nagar',
    'Dugri', 'Pakhowal Road', 'Ferozepur Road', 'Civil Lines',
    'Ghumar Mandi', 'BRS Nagar', 'Rishi Nagar'
  ];

  const tests = [
    { txt: 'My mother can now hear clearly for the first time in a decade. The team is incredibly patient and kind.', name: 'Gurpreet Singh', role: 'Son of patient' },
    { txt: "My son started speech therapy at age 3. Within 6 months his vocabulary exploded. He loves going there.", name: 'Harjinder Kaur', role: 'Mother of patient' },
    { txt: 'Professional evaluation, honest advice, no upselling. Exactly the right CIC aid for my budget.', name: 'Rajesh Kumar', role: 'Hearing aid patient' }
  ];

  const faqs = [
    {
      q: 'What services does SRI Speech & Hearing Aid Centre offer?',
      a: 'SRI Speech & Hearing Aid Centre in Ludhiana offers audiological evaluations (PTA, speech audiometry, tympanometry), rechargeable and CIC digital hearing aids from brands like Signia, Oticon and ReSound, speech therapy for children, voice therapy, and tinnitus management.'
    },
    {
      q: 'Where is SRI Speech & Hearing Aid Centre located and what are your timings?',
      a: 'We are located at Office No. B-18/3697/3, Kochar Market Road, Jawahar Nagar, Near ESI Hospital, Model Gram, Ludhiana, Punjab 141001. Open Monday–Saturday 10:00 AM to 7:00 PM, and Sunday 11:00 AM to 2:00 PM.'
    },
    {
      q: 'How much does a hearing aid cost at SRI Hearing Clinic?',
      a: 'Hearing aid prices vary by type, technology level, and brand. SRI Speech & Hearing Aid Centre offers hearing aids across all budgets — from affordable digital BTEs to premium rechargeable CIC models. Trial periods are available on all brands.'
    },
    {
      q: 'Does SRI Hearing Clinic offer speech therapy for children?',
      a: 'Yes. We provide play-based speech therapy for children with delayed speech, articulation disorders, autism communication support, and stuttering in Punjabi, Hindi, and English.'
    },
    {
      q: 'Can I take a free hearing test online before visiting?',
      a: 'Yes. You can take our free pure-tone self-screening hearing test at srihearing.in/hearing-test using headphones or earphones. It is an awareness screening tool and does not replace a clinical audiological evaluation.'
    }
  ];

  const contactText = {
    en: {
      title: 'Get In Touch',
      sub: 'Book an appointment or visit our clinic. We are here to help you hear and speak better.',
      name: 'Full Name',
      phone: 'Phone Number',
      service: 'Select Service',
      msg: 'Your Message',
      btn: 'Send Booking Request',
      sending: 'Sending Request...',
      waBtn: 'Also Send on WhatsApp',
      hours: 'Opening Hours',
      address: 'Our Address',
      contactInfo: 'Contact Information',
      followLabel: 'Follow Us Online',
      successTitle: 'Inquiry Sent!',
      success: 'Your request has been sent to bvimlesh@gmail.com. For an instant reply, tap below to send it on WhatsApp too.',
      errorMsg: 'Could not send automatically right now. Please tap WhatsApp or Email below to reach us immediately.'
    },
    pa: {
      title: 'ਸੰਪਰਕ ਕਰੋ',
      sub: 'ਮੁਲਾਕਾਤ ਬੁੱਕ ਕਰੋ ਜਾਂ ਸਾਡੇ ਕਲੀਨਿਕ ਤੇ ਆਓ। ਅਸੀਂ ਤੁਹਾਡੀ ਮਦਦ ਲਈ ਤਿਆਰ ਹਾਂ।',
      name: 'ਪੂਰਾ ਨਾਮ',
      phone: 'ਫ਼ੋਨ ਨੰਬਰ',
      service: 'ਸੇਵਾ ਚੁਣੋ',
      msg: 'ਤੁਹਾਡਾ ਸੰਦੇਸ਼',
      btn: 'ਬੁਕਿੰਗ ਭੇਜੋ',
      sending: 'ਭੇਜਿਆ ਜਾ ਰਿਹਾ ਹੈ...',
      waBtn: "ਵਟਸਐਪ 'ਤੇ ਵੀ ਭੇਜੋ",
      hours: 'ਖੁੱਲ੍ਹਣ ਦਾ ਸਮਾਂ',
      address: 'ਸਾਡਾ ਪਤਾ',
      contactInfo: 'ਸੰਪਰਕ ਜਾਣਕਾਰੀ',
      followLabel: 'ਸੋਸ਼ਲ ਮੀਡੀਆ ਤੇ ਜੁੜੋ',
      successTitle: 'ਪੁੱਛਗਿੱਛ ਭੇਜੀ ਗਈ!',
      success: "ਤੁਹਾਡਾ ਸੁਨੇਹਾ bvimlesh@gmail.com 'ਤੇ ਭੇਜ ਦਿੱਤਾ ਗਿਆ ਹੈ। ਤੁਰੰਤ ਜਵਾਬ ਲਈ ਵਟਸਐਪ 'ਤੇ ਵੀ ਭੇਜੋ।",
      errorMsg: 'ਆਟੋਮੈਟਿਕ ਭੇਜਣ ਵਿੱਚ ਸਮੱਸਿਆ ਆਈ। ਕਿਰਪਾ ਕਰਕੇ ਹੇਠਾਂ ਵਟਸਐਪ ਜਾਂ ਈਮੇਲ ਦੀ ਵਰਤੋਂ ਕਰੋ।'
    },
    hi: {
      title: 'संपर्क करें',
      sub: 'अपॉइंटमेंट बुक करें या हमारे क्लिनिक पर आएं। हम आपकी सहायता के लिए यहाँ हैं।',
      name: 'पूरा नाम',
      phone: 'फ़ोन नंबर',
      service: 'सेवा चुनें',
      msg: 'आपका संदेश',
      btn: 'बुकिंग अनुरोध भेजें',
      sending: 'भेजा जा रहा है...',
      waBtn: 'व्हाट्सएप पर भी भेजें',
      hours: 'खुलने का समय',
      address: 'हमारा पता',
      contactInfo: 'संपर्क जानकारी',
      followLabel: 'सोशल मीडिया पर जुड़ें',
      successTitle: 'पूछताछ भेजी गई!',
      success: 'आपका अनुरोध bvimlesh@gmail.com पर भेज दिया गया है। तुरंत उत्तर के लिए नीचे व्हाट्सएप पर भी भेजें।',
      errorMsg: 'अभी स्वचालित रूप से भेजना संभव नहीं हुआ। कृपया तुरंत संपर्क के लिए नीचे व्हाट्सएप या ईमेल चुनें।'
    }
  };

  let formState = $state({ name: '', phone: '', service: '', message: '' });
  let submitting = $state(false);
  let submitted = $state(false);
  let submitError = $state(false);
  let lastWaUrl = $state('');
  let lastMailtoUrl = $state('');

  function buildInquiryText(data: typeof formState) {
    return [
      'New Appointment / Inquiry — SRI Speech & Hearing Aid Centre',
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Service: ${data.service || 'General Inquiry'}`,
      `Message: ${data.message || 'Please call me back.'}`
    ].join('\n');
  }

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    submitting = true;
    submitError = false;

    const text = buildInquiryText(formState);
    lastWaUrl = `https://wa.me/${siteConfig.whatsappForm}?text=${encodeURIComponent(text)}`;
    lastMailtoUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent(`Appointment Inquiry: ${formState.name}`)}&body=${encodeURIComponent(text)}`;

    try {
      const res = await fetch(siteConfig.formSubmitUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: formState.name,
          phone: formState.phone,
          service: formState.service || 'General Inquiry',
          message: formState.message || 'Please call me back.',
          _subject: `New Clinic Inquiry from ${formState.name} (${formState.phone})`,
          _template: 'table',
          _captcha: 'false'
        })
      });
      if (!res.ok) throw new Error('Form submission failed');
      submitted = true;
      formState = { name: '', phone: '', service: '', message: '' };
    } catch {
      submitError = true;
      submitted = true;
    } finally {
      submitting = false;
    }
  }

  function resetForm() {
    submitted = false;
    submitError = false;
  }

  const brands = [
    {
      name: 'Signia', tagline: 'German Innovation',
      desc: {
        en: 'Pioneer in rechargeable hearing aids, sleek designs, and cutting-edge sound processing.',
        pa: 'ਰਿਚਾਰਜਯੋਗ ਹੀਅਰਿੰਗ ਏਡਜ਼, ਸਲੀਕ ਡਿਜ਼ਾਈਨ ਅਤੇ ਆਧੁਨਿਕ ਸਾਊਂਡ ਪ੍ਰੋਸੈਸਿੰਗ ਵਿੱਚ ਮੋਹਰੀ।',
        hi: 'रिचार्जेबल हियरिंग एड्स, स्लीक डिज़ाइन और आधुनिक साउंड प्रोसेसिंग में अग्रणी।'
      },
      link: 'https://www.signia.in/', color: '#D00000', image: '/images/brands/signia.svg'
    },
    {
      name: 'Oticon', tagline: 'Danish BrainHearing™',
      desc: {
        en: 'Premium natural sound quality designed to support how your brain naturally processes sound.',
        pa: 'ਦਿਮਾਗ ਦੁਆਰਾ ਆਵਾਜ਼ ਨੂੰ ਸਮਝਣ ਦੇ ਕੁਦਰਤੀ ਤਰੀਕੇ ਨੂੰ ਸਹੀ ਰੱਖਣ ਲਈ ਪ੍ਰੀਮੀਅਮ ਡੈਨਿਸ਼ ਤਕਨਾਲੋਜੀ।',
        hi: 'मस्तिष्क द्वारा ध्वनि को समझने के प्राकृतिक तरीके का समर्थन करने वाली प्रीमियम डेनिश तकनीक।'
      },
      link: 'https://www.oticon.in/', color: '#002C77', image: '/images/brands/oticon.png'
    },
    {
      name: 'Interton', tagline: 'Smart & Reliable',
      desc: {
        en: 'Essential German-engineered hearing solutions offering great value and ease of use.',
        pa: 'ਵਧੀਆ ਕੀਮਤ ਅਤੇ ਆਸਾਨ ਵਰਤੋਂ ਵਾਲੇ ਜ਼ਰੂਰੀ ਜਰਮਨ-ਇੰਜੀਨੀਅਰਡ ਹੀਅਰਿੰਗ ਹੱਲ।',
        hi: 'बेहतर मूल्य और आसान उपयोग वाले आवश्यक जर्मन-इंजीनियर हियरिंग समाधान।'
      },
      link: 'https://www.interton.com/', color: '#4CAF50', image: '/images/brands/interton.png'
    },
    {
      name: 'ReSound', tagline: 'Organic Hearing',
      desc: {
        en: 'Outstanding connectivity with Apple/Android and natural sound in challenging environments.',
        pa: 'ਐਪਲ/ਐਂਡਰਾਇਡ ਨਾਲ ਸ਼ਾਨਦਾਰ ਕੁਨੈਕਟੀਵਿਟੀ ਅਤੇ ਭੀੜ-ਭੜੱਕੇ ਵਾਲੇ ਮਾਹੌਲ ਵਿੱਚ ਕੁਦਰਤੀ ਆਵਾਜ਼।',
        hi: 'एप्पल/एंड्रॉयड के साथ शानदार कनेक्टिविटी और चुनौतीपूर्ण वातावरण में प्राकृतिक ध्वनि।'
      },
      link: 'https://www.resound.com/en-in', color: '#D12026', image: '/images/brands/resound.png'
    },
    {
      name: 'Hansaton', tagline: 'Sonova Technology',
      desc: {
        en: 'Swiss-backed innovative solutions with a focus on design aesthetics and hearing comfort.',
        pa: 'ਡਿਜ਼ਾਈਨ ਅਤੇ ਸੁਣਨ ਦੀ ਸਹੂਲਤ ‘ਤੇ ਕੇਂਦ੍ਰਿਤ ਸਵਿਸ-ਸਮਰਥਿਤ ਨਵੀਨਤਾਕਾਰੀ ਹੱਲ।',
        hi: 'डिज़ाइन और सुनने की सुविधा पर केंद्रित स्विस-समर्थित अभिनव समाधान।'
      },
      link: 'https://www.hansaton.com/', color: '#E26D14', image: '/images/brands/hansaton.png'
    },
    {
      name: 'Rexton', tagline: 'Lifetime Durability',
      desc: {
        en: 'Tough, reliable hearing aids designed to withstand the challenges of daily life.',
        pa: 'ਰੋਜ਼ਾਨਾ ਜ਼ਿੰਦਗੀ ਦੀਆਂ ਚੁਣੌਤੀਆਂ ਦਾ ਸਾਹਮਣਾ ਕਰਨ ਲਈ ਤਿਆਰ ਕੀਤੀਆਂ ਗਈਆਂ ਮਜ਼ਬੂਤ ਅਤੇ ਭਰੋਸੇਮੰਦ ਹੀਅਰਿੰਗ ਏਡਜ਼।',
        hi: 'दैनिक जीवन की चुनौतियों का सामना करने के लिए तैयार की गईं मजबूत और विश्वसनीय हियरिंग एड्स।'
      },
      link: 'https://www.rexton.com/', color: '#007BFF', image: '/images/brands/rexton.png'
    },
    {
      name: 'A&M', tagline: 'Simple & Proven',
      desc: {
        en: 'Affordable, easy-to-fit digital hearing aids with proven, reliable performance.',
        pa: 'ਭਰੋਸੇਮੰਦ ਕਾਰਗੁਜ਼ਾਰੀ ਦੇ ਨਾਲ ਕਿਫਾਇਤੀ ਅਤੇ ਫਿੱਟ ਕਰਨ ਵਿੱਚ ਆਸਾਨ ਡਿਜੀਟਲ ਹੀਅਰਿੰਗ ਏਡਜ਼।',
        hi: 'विश्वसनीय प्रदर्शन के साथ सस्ती और फिट करने में आसान डिजिटल हियरिंग एड्स।'
      },
      link: 'https://www.am-hearing.com/', color: '#9C27B0', image: '/images/brands/am.webp'
    }
  ];

  const brandText = {
    en: {
      title: 'Hearing Aid Brands We Offer',
      sub: "We provide professional consultations, trials, and support for the world's leading hearing aid technologies.",
      viewBtn: 'Visit Official Site'
    },
    pa: {
      title: 'ਹੀਅਰਿੰਗ ਏਡ ਬ੍ਰਾਂਡ ਜੋ ਅਸੀਂ ਪੇਸ਼ ਕਰਦੇ ਹਾਂ',
      sub: 'ਅਸੀਂ ਦੁਨੀਆ ਦੇ ਪ੍ਰਮੁੱਖ ਹੀਅਰਿੰਗ ਏਡ ਬ੍ਰਾਂਡਾਂ ਲਈ ਕੰਸਲਟੇਸ਼ਨ, ਟ੍ਰਾਇਲ ਅਤੇ ਸਹਾਇਤਾ ਪ੍ਰਦਾਨ ਕਰਦੇ ਹਾਂ।',
      viewBtn: 'ਅਧਿਕਾਰਤ ਸਾਈਟ ਦੇਖੋ'
    },
    hi: {
      title: 'हियरिंग एड ब्रांड जो हम प्रदान करते हैं',
      sub: 'हम दुनिया की प्रमुख हियरिंग एड तकनीकों के लिए परामर्श, परीक्षण और सहायता प्रदान करते हैं।',
      viewBtn: 'आधिकारिक साइट देखें'
    }
  };

  const campText = {
    en: {
      title: 'Community Medical Camps',
      sub: 'Bringing expert audiology and speech therapy services directly to your community across Punjab.',
      desc: 'SRI Speech & Hearing Clinic regularly organizes free and subsidized medical camps to identify hearing loss and speech delays early. We believe that everyone deserves the gift of sound and clear speech, regardless of their financial circumstances.',
      statCamps: '50+', statCampsLbl: 'Camps Held',
      statPatients: '2,000+', statPatientsLbl: 'Patients Screened',
      ctaRegister: 'Inquire on WhatsApp',
      ctaHost: 'Host a Camp in Your Area',
      features: [
        { t: 'Free Audiometry Test', d: 'Get a professional hearing screening at zero cost.' },
        { t: 'Speech Consultations', d: 'Expert guidance for children with speech delays or stuttering.' },
        { t: 'Live Hearing Aid Trial', d: 'Experience advanced digital hearing aids on the spot.' },
        { t: 'Special Subsidies', d: 'Up to 30% discount on hearing aids for underprivileged patients.' }
      ]
    },
    pa: {
      title: 'ਮੁਫ਼ਤ ਮੈਡੀਕਲ ਕੈਂਪ',
      sub: 'ਪੰਜਾਬ ਭਰ ਵਿੱਚ ਤੁਹਾਡੇ ਇਲਾਕੇ ਵਿੱਚ ਆਡੀਓਲੋਜੀ ਅਤੇ ਸਪੀਚ ਥੈਰੇਪੀ ਸੇਵਾਵਾਂ ਪਹੁੰਚਾਉਣਾ।',
      desc: 'SRI ਸਪੀਚ ਐਂਡ ਹੀਅਰਿੰਗ ਕਲੀਨਿਕ ਸੁਣਨ ਸ਼ਕਤੀ ਦੀ ਕਮੀ ਅਤੇ ਬੋਲਣ ਵਿੱਚ ਦੇਰੀ ਦੀ ਜਲਦੀ ਪਛਾਣ ਕਰਨ ਲਈ ਨਿਯਮਤ ਤੌਰ ‘ਤੇ ਮੁਫ਼ਤ ਅਤੇ ਸਬਸਿਡੀ ਵਾਲੇ ਮੈਡੀਕਲ ਕੈਂਪ ਲਗਾਉਂਦਾ ਹੈ।',
      statCamps: '50+', statCampsLbl: 'ਲਗਾਏ ਗਏ ਕੈਂਪ',
      statPatients: '2,000+', statPatientsLbl: 'ਮਰੀਜ਼ਾਂ ਦੀ ਜਾਂਚ',
      ctaRegister: "ਵਟਸਐਪ 'ਤੇ ਪੁੱਛਗਿੱਛ ਕਰੋ",
      ctaHost: 'ਆਪਣੇ ਇਲਾਕੇ ਵਿੱਚ ਕੈਂਪ ਲਗਵਾਓ',
      features: [
        { t: 'ਮੁਫ਼ਤ ਆਡੀਓਮੈਟਰੀ ਟੈਸਟ', d: 'ਬਿਨਾਂ ਕਿਸੇ ਖਰਚੇ ਦੇ ਪੇਸ਼ੇਵਰ ਸੁਣਨ ਦੀ ਜਾਂਚ ਪ੍ਰਾਪਤ ਕਰੋ।' },
        { t: 'ਬੋਲਣ ਦੀ ਥੈਰੇਪੀ ਸਲਾਹ', d: 'ਬੋਲਣ ਵਿੱਚ ਦੇਰੀ ਜਾਂ ਹਕਲਾਉਣ ਵਾਲੇ ਬੱਚਿਆਂ ਲਈ ਮਾਹਰ ਸਲਾਹ।' },
        { t: 'ਹੀਅਰਿੰਗ ਏਡ ਦਾ ਲਾਈਵ ਟ੍ਰਾਇਲ', d: 'ਮੌਕੇ ‘ਤੇ ਹੀ ਨਵੀਨਤਮ ਡਿਜੀਟਲ ਹੀਅਰਿੰਗ ਏਡਜ਼ ਦਾ ਅਨੁਭਵ ਕਰੋ।' },
        { t: 'ਵਿਸ਼ੇਸ਼ ਸਬਸਿਡੀਆਂ', d: 'ਲੋੜਵੰਦ ਮਰੀਜ਼ਾਂ ਲਈ ਹੀਅਰਿੰਗ ਏਡ ‘ਤੇ 30% ਤੱਕ ਦੀ ਵਿਸ਼ੇਸ਼ ਛੋਟ।' }
      ]
    },
    hi: {
      title: 'सामुदायिक मेडिकल कैंप',
      sub: 'पंजाब भर में आपके क्षेत्र में ऑडियोलॉजी और स्पीच थेरेपी सेवाएं पहुंचाना।',
      desc: 'SRI स्पीच एंड हियरिंग क्लिनिक सुनने की क्षमता में कमी और बोलने में देरी की जल्द पहचान करने के लिए नियमित रूप से मुफ्त और रियायती मेडिकल कैंप आयोजित करता है।',
      statCamps: '50+', statCampsLbl: 'आयोजित कैंप',
      statPatients: '2,000+', statPatientsLbl: 'मरीजों की जांच',
      ctaRegister: 'व्हाट्सएप पर पूछताछ करें',
      ctaHost: 'अपने क्षेत्र में कैंप आयोजित करवाएं',
      features: [
        { t: 'मुफ्त ऑडियोमेट्री टेस्ट', d: 'बिना किसी लागत के पेशेवर रूप से सुनने की जांच प्राप्त करें।' },
        { t: 'स्पीच थेरेपी परामर्श', d: 'बोलने में देरी या हकलाने वाले बच्चों के लिए विशेषज्ञ मार्गदर्शन।' },
        { t: 'हियरिंग एड का लाइव ट्रायल', d: 'मौके पर ही आधुनिक डिजिटल हियरिंग एड का अनुभव करें।' },
        { t: 'विशेष सब्सिडी', d: 'जरूरतमंद मरीजों के लिए हियरिंग एड पर 30% तक की विशेष छूट।' }
      ]
    }
  };

  onMount(() => {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    document.querySelectorAll('.fade-in').forEach(el => io.observe(el));

    // Show offer popup when home page opens, at most once every 15 minutes
    const POPUP_KEY = 'sri_offer_popup_last_shown';
    const COOLDOWN_MS = 15 * 60 * 1000;
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const last = Number(localStorage.getItem(POPUP_KEY) || '0');
      const now = Date.now();
      if (!last || now - last >= COOLDOWN_MS) {
        timer = setTimeout(() => {
          offerCtx?.open();
          try {
            localStorage.setItem(POPUP_KEY, String(Date.now()));
          } catch {
            // ignore storage errors
          }
        }, 1200);
      }
    } catch {
      // ignore storage errors
    }

    return () => {
      io.disconnect();
      if (timer) clearTimeout(timer);
    };
  });
</script>

<svelte:head>
  <title>{seo[lang].title}</title>
  <meta name="description" content={seo[lang].desc} />
  <meta property="og:title" content={seo[lang].ogTitle} />
  <meta property="og:description" content={seo[lang].ogDesc} />
  <meta name="twitter:title" content={seo[lang].title} />
  <meta name="twitter:description" content={seo[lang].desc} />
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
    "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": `${siteConfig.domain}/` }]
  })}<\/script>`}
</svelte:head>

<section class="hero hero-full">
  <div class="hero-bg" aria-hidden="true">
    <picture>
      <source srcset="/images/hero_clinic.webp" type="image/webp" />
      <img src="/images/hero_clinic.png" alt="" width="1024" height="1024" fetchpriority="high" />
    </picture>
    <div class="hero-scrim"></div>
  </div>
  <div class="wrap hero-full-inner">
    <div class="hero-copy">
      <div class="hero-badge hero-badge-light anim-up">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px;"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
        {h[lang].badge}
      </div>
      <h1 class="t-hero hero-title-light anim-up anim-d1">{h[lang].h1}<br><span>{h[lang].h2}</span></h1>
      <p class="t-body-lg hero-desc hero-desc-light anim-up anim-d2">{h[lang].desc}</p>
      <div class="hero-actions anim-up anim-d3">
        <a href="tel:{siteConfig.phoneHref}" class="btn btn-cream btn-lg">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.8.36 1.58.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c1.23.34 2.01.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          {h[lang].cta1}
        </a>
        <a href="https://wa.me/{siteConfig.whatsappPrimary}?text={encodeURIComponent('Hello, I would like to book an appointment at SRI Speech & Hearing Aid Centre, Ludhiana.')}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-lg">
          WhatsApp Us
        </a>
      </div>
      <a href={localizeLink('/hearing-test', lang)} class="hero-quiet-link hero-quiet-light anim-up anim-d3" id="hero-hearing-test-cta">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px;flex-shrink:0;"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>
        {lang === 'pa' ? 'ਮੁਫ਼ਤ ਔਨਲਾਈਨ ਸੁਣਨ ਟੈਸਟ ਕਰੋ →' : lang === 'hi' ? 'मुफ्त ऑनलाइन श्रवण जांच करें →' : 'Or take the free 3-minute online hearing test →'}
      </a>
      <div class="hero-stats hero-stats-light anim-up anim-d4">
        {#each h[lang].stats as s}<div class="hero-stat"><strong>{s[0]}</strong><span>{s[1]}</span></div>{/each}
      </div>
    </div>
  </div>
</section>

<section class="sec bg-white" id="how-it-works">
  <div class="wrap">
    <div class="fade-in" style="text-align:center; max-width:600px; margin:0 auto 2.5rem;">
      <p class="t-label">{visitSteps[lang].label}</p>
      <h2 class="t-h2" style="margin:0.75rem 0;">{visitSteps[lang].title}</h2>
      <p class="t-body">{visitSteps[lang].sub}</p>
    </div>
    <div class="g3 steps-grid fade-in">
      {#each visitSteps[lang].steps as step}
        <div class="step-card">
          <div class="step-num" aria-hidden="true">{step.n}</div>
          <h3 class="t-h3">{step.t}</h3>
          <p class="t-body" style="font-size:0.95rem;">{step.d}</p>
        </div>
      {/each}
    </div>
  </div>
</section>

<section class="sec bg-cream" id="who-we-help">
  <div class="wrap">
    <div class="fade-in" style="text-align:center; max-width:620px; margin:0 auto 2.75rem;">
      <p class="t-label">{pathways[lang].label}</p>
      <h2 class="t-h2" style="margin:0.75rem 0;">{pathways[lang].title}</h2>
      <p class="t-body">{pathways[lang].sub}</p>
    </div>
    <div class="g4">
      {#each pathways[lang].items as p, i}
        <div class="card pathway-card fade-in" style="transition-delay:{i*50}ms;">
          <div class="pathway-emoji">{@html p.icon}</div>
          <h3 class="t-h3">{p.t}</h3>
          <p class="t-body" style="font-size:0.95rem;">{p.d}</p>
          <a href={localizeLink(p.href, lang)} class="pathway-link">{p.cta} &rarr;</a>
        </div>
      {/each}
    </div>
  </div>
</section>

<OfferBanner onclaim={() => offerCtx?.open()} />

<section class="sec bg-white" id="services">
  <div class="wrap">
    <div class="fade-in" style="text-align:center; max-width:580px; margin:0 auto 3rem;">
      <p class="t-label">What We Treat</p>
      <h2 class="t-h2" style="margin:0.75rem 0;">Comprehensive Hearing & Speech Care</h2>
      <p class="t-body">From hearing loss to childhood speech delays — expert care for every patient under one roof.</p>
    </div>
    <div class="g4">
      {#each svcs as s, i}
        <a href={localizeLink(s.href, lang)} class="card svc-card fade-in" style="transition-delay:{i*50}ms; text-decoration:none;">
          <div class="svc-icon">{@html s.svg}</div>
          <h3 class="t-h3">{lang==='pa' ? s.tp : lang==='hi' ? s.th : s.t}</h3>
          <p class="t-body" style="font-size:0.9375rem;">{s.d}</p>
          <span class="svc-learn">Learn more &rarr;</span>
        </a>
      {/each}
    </div>
    <div style="text-align:center; margin-top:2.5rem;" class="fade-in">
      <a href={localizeLink('/services', lang)} class="btn btn-green">Explore All Services</a>
    </div>
  </div>
</section>

<!-- Brands Strip (clean, calm, scannable) -->
<section class="brand-strip-sec bg-cream" id="brands">
  <div class="wrap">
    <p class="brand-strip-lbl">{brandText[lang].title}</p>
    <div class="brand-strip-row">
      {#each brands as b}
        <a href={b.link} target="_blank" rel="noopener noreferrer" class="brand-strip-item" title="{b.name} — {b.tagline}" aria-label={b.name}>
          <img src={b.image} alt="{b.name} logo" loading="lazy" />
        </a>
      {/each}
    </div>
  </div>
</section>

<section class="sec" id="about">
  <div class="wrap">
    <div class="about-grid">
      <div class="about-img fade-in">
        <picture>
          <source srcset="/images/about_team.webp" type="image/webp" />
          <img src="/images/about_team.png" alt="SRI Speech & Hearing Aid Centre care team in Ludhiana" width="1024" height="1024" loading="lazy" />
        </picture>
      </div>
      <div class="fade-in">
        <p class="t-label">About Us</p>
        <h2 class="t-h2" style="margin:0.75rem 0 1rem;">Ludhiana's Most Trusted Hearing & Speech Clinic</h2>
        <p class="t-body" style="margin-bottom:2rem;">Located on Kochar Market Road, Jawahar Nagar, near ESI Hospital in Model Gram, SRI Speech & Hearing Aid Centre has served the Ludhiana community with expert audiological care for over 25 years. We combine clinical expertise with genuine warmth.</p>
        <div style="display:flex; flex-direction:column; gap:1.25rem; margin-bottom:2rem;">
          <div class="chk"><div class="chk-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div><div><strong>Trusted Local Care</strong><br><span class="t-small">2000+ patients helped across Ludhiana & Punjab</span></div></div>
          <div class="chk"><div class="chk-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg></div><div><strong>All Brands, All Budgets</strong><br><span class="t-small">Rechargeable, CIC, BTE — trial periods available</span></div></div>
        </div>
        <a href={localizeLink('/#contact', lang)} class="btn btn-outline">Book a Free Consultation</a>
      </div>
    </div>
  </div>
</section>

<section class="sec bg-white" id="why-us">
  <div class="wrap">
    <div class="fade-in" style="max-width:580px; margin:0 auto 3rem; text-align:center;">
      <p class="t-label">Why Choose Us</p>
      <h2 class="t-h2" style="margin:0.75rem 0;">The SRI Difference</h2>
      <p class="t-body">Clinical excellence with a warm, family-first approach.</p>
    </div>
    <div class="g2">
      {#each why as w, i}<div class="card svc-card fade-in" style="transition-delay:{i*60}ms; align-items:flex-start; text-align:left;">
        <div class="why-n">{w.n}</div>
        <h3 class="t-h3">{w.t}</h3>
        <p class="t-body" style="font-size:0.9375rem;">{w.d}</p>
      </div>{/each}
    </div>
  </div>
</section>

<!-- Hearing Test Teaser -->
<section class="sec bg-cream" id="hearing-test-teaser">
  <div class="wrap">
    <div class="ht-teaser fade-in">
      <div class="ht-teaser-left">
        <p class="t-label">Self-Screening Tool</p>
        <h2 class="t-h2" style="margin:0.75rem 0 1rem;">Check Your Hearing From Home</h2>
        <p class="t-body" style="margin-bottom:1.5rem;">Our free online hearing screening uses pure tones played through your headphones to test which frequencies you can hear — separately for each ear. Get an instant report in under 5 minutes.</p>
        <ul class="ht-teaser-features">
          <li><div class="ht-feat-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg></div><span>Pure-tone test across 8 frequencies (250 Hz to 16 kHz)</span></li>
          <li><div class="ht-feat-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg></div><span>Left ear and right ear tested independently</span></li>
          <li><div class="ht-feat-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg></div><span>Instant report with hearing age estimate and personalised tips</span></li>
          <li><div class="ht-feat-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></div><span>Download your report as a PDF</span></li>
        </ul>
        <div style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-top:2rem;">
          <a href={localizeLink('/hearing-test', lang)} class="btn btn-green btn-lg">Start Hearing Test</a>
          <a href={localizeLink('/#contact', lang)} class="btn btn-outline btn-lg">Book a Clinical Test</a>
        </div>
        <p class="t-small" style="margin-top:1rem;">Requires headphones or earphones. This is a self-screening tool — not a clinical audiological evaluation.</p>
      </div>
      <div class="ht-teaser-visual fade-in" style="transition-delay:100ms;">
        <div class="ht-freq-display">
          <div class="ht-freq-label">Frequency Range Tested</div>
          <div class="ht-freq-bars">
            {#each [250, 500, 1000, 2000, 4000, 8000, 12000, 16000] as freq, i}
              <div class="ht-freq-bar-wrap">
                <div class="ht-freq-bar-fill" style="height:{30 + i * 8}%; animation-delay:{i * 80}ms;"></div>
                <div class="ht-freq-hz">{freq >= 1000 ? (freq/1000) + 'k' : freq}</div>
              </div>
            {/each}
          </div>
          <div class="ht-freq-axis">
            <span>Low</span><span>Hz</span><span>High</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Inside Our Clinic Gallery -->
<section class="sec bg-cream" id="gallery">
  <div class="wrap">
    <div class="gallery-head fade-in">
      <div>
        <p class="t-label">Inside Our Clinic</p>
        <h2 class="t-h2" style="margin:0.5rem 0 0;">Warm, Modern &amp; Welcoming Care</h2>
      </div>
      <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer" class="btn btn-outline">
        View Clinic Photos on Google Maps &rarr;
      </a>
    </div>
    <div class="gallery-bento fade-in">
      <figure class="gallery-tile gallery-tile-lg">
        <picture>
          <source srcset="/images/hero_clinic.webp" type="image/webp" />
          <img src="/images/hero_clinic.png" alt="Consultation room at SRI Speech & Hearing Aid Centre Ludhiana" loading="lazy" width="1024" height="1024" />
        </picture>
        <figcaption>Friendly One-on-One Consultations</figcaption>
      </figure>
      <figure class="gallery-tile">
        <picture>
          <source srcset="/images/hearing_aid.webp" type="image/webp" />
          <img src="/images/hearing_aid.png" alt="Rechargeable digital hearing aids and charging case" loading="lazy" width="1152" height="864" />
        </picture>
        <figcaption>Latest Rechargeable &amp; CIC Devices</figcaption>
      </figure>
      <figure class="gallery-tile">
        <picture>
          <source srcset="/images/speech_therapy.webp" type="image/webp" />
          <img src="/images/speech_therapy.png" alt="Play-based speech therapy room for children in Ludhiana" loading="lazy" width="1248" height="832" />
        </picture>
        <figcaption>Joyful Speech Therapy for Kids</figcaption>
      </figure>
    </div>
  </div>
</section>

<section class="sec" id="testimonials">
  <div class="wrap">
    <div class="fade-in" style="max-width:580px; margin:0 auto 3rem; text-align:center;">
      <p class="t-label">Patient Stories</p>
      <h2 class="t-h2" style="margin:0.75rem 0;">What Our Patients Say</h2>
    </div>
    <div class="g3">
      {#each tests as t, i}<div class="card tst-card fade-in" style="transition-delay:{i*80}ms;">
        <div class="tst-q"><svg viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg></div>
        <p class="tst-txt">"{t.txt}"</p>
        <div class="tst-who">
          <div class="tst-av"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>
          <div><div class="tst-name">{t.name}</div><div class="tst-role">{t.role}</div></div>
        </div>
      </div>{/each}
    </div>
  </div>
</section>

<!-- Medical Camps Section -->
<section class="sec bg-white" id="camps">
  <div class="wrap">
    <div class="camp-grid">
      <div class="camp-content fade-in">
        <p class="t-label">Social Impact</p>
        <h2 class="t-h2" style="margin:0.75rem 0 1rem;">{campText[lang].title}</h2>
        <p class="t-body-lg" style="color: var(--green-mid); font-weight: 600; margin-bottom: 1rem;">{campText[lang].sub}</p>
        <p class="t-body" style="margin-bottom: 2rem;">{campText[lang].desc}</p>

        <div class="camp-stats">
          <div class="camp-stat-item">
            <div class="camp-stat-num">{campText[lang].statCamps}</div>
            <div class="camp-stat-lbl">{campText[lang].statCampsLbl}</div>
          </div>
          <div style="width: 1px; background: var(--border);"></div>
          <div class="camp-stat-item">
            <div class="camp-stat-num">{campText[lang].statPatients}</div>
            <div class="camp-stat-lbl">{campText[lang].statPatientsLbl}</div>
          </div>
        </div>

        <div class="camp-features">
          {#each campText[lang].features as f, i}
            <div class="camp-feature-card">
              <div class="camp-feature-icon">
                {#if i === 0}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>
                {:else if i === 1}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                {:else if i === 2}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
                {:else}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" ry="2"/><line x1="12" y1="4" x2="12" y2="20"/><line x1="2" y1="12" x2="22" y2="12"/></svg>
                {/if}
              </div>
              <div>
                <h4 class="camp-feature-title">{f.t}</h4>
                <p class="camp-feature-desc">{f.d}</p>
              </div>
            </div>
          {/each}
        </div>

        <div style="display:flex; gap:1rem; flex-wrap:wrap;">
          <a href="https://wa.me/{siteConfig.whatsappPrimary}?text=Hello%2C%20I%20want%20to%20inquire%20about%20upcoming%20medical%20camps." target="_blank" rel="noopener noreferrer" class="btn btn-green">{campText[lang].ctaRegister}</a>
          <a href="https://wa.me/{siteConfig.whatsappPrimary}?text=Hello%2C%20I%20want%20to%20know%20more%20about%20your%20medical%20camps%20or%20host%20one." target="_blank" rel="noopener noreferrer" class="btn btn-outline">{campText[lang].ctaHost}</a>
        </div>
      </div>

      <div class="camp-img fade-in" style="transition-delay: 150ms;">
        <picture>
          <source srcset="/images/medical_camp.webp" type="image/webp" />
          <img src="/images/medical_camp.png" alt="Hearing evaluation camp in Punjab" width="1024" height="1024" loading="lazy" />
        </picture>
      </div>
    </div>
  </div>
</section>

<!-- Visible FAQ Accordion (matches FAQPage JSON-LD) -->
<section class="sec bg-cream" id="faq">
  <div class="wrap" style="max-width: 820px;">
    <div class="fade-in" style="text-align:center; margin-bottom:2.5rem;">
      <p class="t-label">Common Questions</p>
      <h2 class="t-h2" style="margin:0.75rem 0;">Frequently Asked Questions</h2>
    </div>
    <div class="faq-list fade-in">
      {#each faqs as f, i}
        <details class="faq-item" open={i === 0}>
          <summary class="faq-q">{f.q}</summary>
          <p class="faq-a">{f.a}</p>
        </details>
      {/each}
    </div>
  </div>
</section>

<section class="sec bg-white" id="contact">
  <div class="wrap">
    <div class="contact-grid fade-in">
      <div class="contact-info">
        <p class="t-label">{contactText[lang].contactInfo}</p>
        <h2 class="t-h2" style="margin: 0.5rem 0 1.5rem;">{contactText[lang].title}</h2>
        <p class="t-body" style="margin-bottom: 2rem;">{contactText[lang].sub}</p>

        <div class="contact-details">
          <div class="contact-detail-item">
            <div class="contact-icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:20px;height:20px;"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.8.36 1.58.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c1.23.34 2.01.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </div>
            <div>
              <strong>Phone &amp; WhatsApp</strong>
              <p class="t-body"><a href="tel:{siteConfig.phoneHref}">{siteConfig.phoneDisplay}</a></p>
              <p class="t-body"><a href="tel:{siteConfig.secondaryPhoneHref}">{siteConfig.secondaryPhoneDisplay}</a></p>
            </div>
          </div>

          <div class="contact-detail-item">
            <div class="contact-icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:20px;height:20px;"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </div>
            <div>
              <strong>Email</strong>
              <p class="t-body"><a href="mailto:{siteConfig.email}">{siteConfig.email}</a></p>
            </div>
          </div>

          <div class="contact-detail-item">
            <div class="contact-icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:20px;height:20px;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            </div>
            <div>
              <strong>{contactText[lang].address}</strong>
              <p class="t-body">{siteConfig.address[lang]}</p>
            </div>
          </div>

          <div class="contact-detail-item">
            <div class="contact-icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:20px;height:20px;"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            </div>
            <div>
              <strong>{contactText[lang].hours}</strong>
              <p class="t-body">{siteConfig.hours[lang]}</p>
            </div>
          </div>

          <div class="contact-social-box">
            <strong>{contactText[lang].followLabel}</strong>
            <div class="contact-social-links">
              {#each socialLinksList as s}
                <a href={s.href} target="_blank" rel="noopener noreferrer" class="social-pill" aria-label={s.label}>
                  {s.label}
                </a>
              {/each}
            </div>
          </div>
        </div>
      </div>

      <div class="contact-form-container" aria-live="polite">
        {#if submitted}
          <div class="success-message" role="status">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:48px;height:48px;color:var(--green);margin-bottom:1rem;"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            <h3 class="t-h3" style="margin-bottom: 0.5rem;">{submitError ? 'Almost Done!' : contactText[lang].successTitle}</h3>
            <p class="t-body" style="text-align:center; margin-bottom:1.5rem;">
              {submitError ? contactText[lang].errorMsg : contactText[lang].success}
            </p>
            <div style="display:flex; flex-direction:column; gap:0.75rem; width:100%; max-width:300px;">
              <a href={lastWaUrl} target="_blank" rel="noopener noreferrer" class="btn btn-green btn-full">{contactText[lang].waBtn}</a>
              {#if submitError}
                <a href={lastMailtoUrl} class="btn btn-outline btn-full">Send via Email App</a>
              {/if}
              <button type="button" class="btn btn-outline btn-full" onclick={resetForm}>Send Another Inquiry</button>
            </div>
          </div>
        {:else}
          <div class="form-text-first">
            <strong>Prefer typing over calling?</strong> Submit this form or message us directly on WhatsApp — no phone call required.
          </div>
          <form onsubmit={handleSubmit} class="contact-form">
            <div class="form-group">
              <label for="name">{contactText[lang].name}</label>
              <input type="text" id="name" name="name" autocomplete="name" bind:value={formState.name} required placeholder="Full Name" />
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="phone">{contactText[lang].phone}</label>
                <input type="tel" id="phone" name="phone" autocomplete="tel" bind:value={formState.phone} required placeholder="+91 XXXXX XXXXX" />
              </div>

              <div class="form-group">
                <label for="service">{contactText[lang].service}</label>
                <select id="service" bind:value={formState.service} required style="background: var(--white);">
                  <option value="" disabled>-- Select --</option>
                  <option value="Hearing Aids">Hearing Aids</option>
                  <option value="Speech Therapy">Speech Therapy</option>
                  <option value="Voice Therapy">Voice Therapy</option>
                  <option value="Audiological Tests / PTA">Audiological Tests (PTA)</option>
                  <option value="Tinnitus Care">Tinnitus Care</option>
                  <option value="Medical Camp">Medical Camp</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label for="message">{contactText[lang].msg}</label>
              <textarea id="message" rows="4" bind:value={formState.message} placeholder="Tell us how we can help you..."></textarea>
            </div>

            <button type="submit" class="btn btn-green btn-full" disabled={submitting}>
              {submitting ? contactText[lang].sending : contactText[lang].btn}
            </button>
            <p class="t-small" style="text-align:center;">
              Delivered to <strong>{siteConfig.email}</strong> &middot; Instant WhatsApp option for <strong>{siteConfig.secondaryPhoneDisplay}</strong>
            </p>
          </form>
        {/if}
      </div>
    </div>

    <!-- Areas Served in Ludhiana (Local SEO & Trust) -->
    <div class="areas-served fade-in">
      <strong>Serving families across Ludhiana:</strong>
      <div class="areas-chips">
        {#each serviceAreas as area}
          <span class="area-chip">{area}</span>
        {/each}
      </div>
    </div>

    <!-- On-page Embedded Google Map -->
    <div class="contact-map-embed fade-in">
      <iframe
        src={siteConfig.mapsEmbedUrl}
        width="100%"
        height="340"
        style="border:0; display:block;"
        allowfullscreen
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        title="SRI Speech & Hearing Aid Centre Ludhiana on Google Maps"
      ></iframe>
    </div>
  </div>
</section>

<div class="wrap fade-in" style="padding-bottom: 3rem;">
  <div class="cta-b">
    <p class="t-label" style="color:rgba(255,255,255,0.6);">Take the First Step</p>
    <h2 class="t-h2" style="color:white; margin:0.75rem 0 0.5rem;">Ready to Hear Better?</h2>
    <p class="t-body" style="color:rgba(255,255,255,0.75); max-width:460px; margin:0 auto;">Book a hearing test or speech evaluation today. Open Mon–Sat 10 AM – 7 PM &amp; Sunday 11 AM – 2 PM.</p>
    <div class="cta-acts">
      <a href="tel:{siteConfig.phoneHref}" class="btn btn-cream btn-lg">Call {siteConfig.phoneDisplay}</a>
      <a href="https://wa.me/{siteConfig.whatsappPrimary}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-lg">WhatsApp Us</a>
    </div>
  </div>
</div>
