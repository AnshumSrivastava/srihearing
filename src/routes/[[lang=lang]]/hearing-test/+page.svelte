<script lang="ts">
  import { onDestroy, getContext } from 'svelte';
  import { page } from '$app/stores';
  import { browser } from '$app/environment';
  import { localizeLink, getLangUrl } from '$lib';

  const ctx = getContext<{ lang: 'en' | 'pa' | 'hi' }>('lang');
  let lang = $derived(ctx?.lang ?? 'en');

  // Reactively derive if we are in standalone mode
  let isStandalone = $derived(browser && $page.url.searchParams.has('standalone'));

  // ── Constants ────────────────────────────────────────────────────
  const SWEEP_DURATION = 32; // seconds — 20 Hz to 30 kHz
  const FREQ_MIN = 20;
  const FREQ_MAX = 30000;
  // Axis markers (Hz) — shown on the spectrum bar
  const MARKERS = [20, 50, 100, 250, 500, 1000, 2000, 4000, 8000, 16000, 20000, 30000];
  // Condensed mobile markers
  const MOBILE_MARKERS = [20, 100, 500, 2000, 8000, 20000, 30000];

  // Discrete frequencies for the results bar graph
  const BAR_FREQS = [125, 250, 500, 1000, 2000, 4000, 8000, 12000, 16000, 20000, 25000, 30000];

  function isFreqHeard(freq: number, intervals: Interval[]): boolean {
    return intervals.some(iv => freq >= iv.startFreq && freq <= iv.endFreq);
  }

  function getFreqAtTime(elapsed: number): number {
    const t = Math.max(0, Math.min(elapsed, SWEEP_DURATION));
    return FREQ_MIN * Math.pow(FREQ_MAX / FREQ_MIN, t / SWEEP_DURATION);
  }
  function getPosForFreq(freq: number): number {
    return Math.log(Math.max(freq, FREQ_MIN) / FREQ_MIN) / Math.log(FREQ_MAX / FREQ_MIN);
  }
  function fmtHz(hz: number): string {
    if (hz >= 1000) return (hz / 1000).toFixed(hz >= 10000 ? 0 : 1) + ' kHz';
    return Math.round(hz) + ' Hz';
  }
  function fmtMarker(hz: number): string {
    if (hz >= 1000) return (hz / 1000) + 'k';
    return String(hz);
  }

  // ── Audio engine ─────────────────────────────────────────────────
  let audioCtx: AudioContext | null = null;
  let osc: OscillatorNode | null = null;
  let gain: GainNode | null = null;
  let pan: StereoPannerNode | null = null;
  let sweepStartCtxTime = 0;
  let rafId = 0;

  function initAudio() {
    if (!audioCtx) audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
  }

  function startSweep(ear: 'left' | 'right') {
    stopSweep();
    if (!audioCtx) return;
    osc  = audioCtx.createOscillator();
    gain = audioCtx.createGain();
    pan  = audioCtx.createStereoPanner();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(FREQ_MIN, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(FREQ_MAX, audioCtx.currentTime + SWEEP_DURATION);
    gain.gain.setValueAtTime(0, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.03, audioCtx.currentTime + 0.12);
    pan.pan.setValueAtTime(ear === 'left' ? -1 : 1, audioCtx.currentTime);

    osc.connect(gain); gain.connect(pan); pan.connect(audioCtx.destination);
    osc.start();
    sweepStartCtxTime = audioCtx.currentTime;
    tick();
  }

  function stopSweep() {
    if (typeof cancelAnimationFrame !== 'undefined') {
      cancelAnimationFrame(rafId);
    }
    if (osc) {
      try {
        gain?.gain.linearRampToValueAtTime(0, (audioCtx?.currentTime ?? 0) + 0.06);
        if (typeof setTimeout !== 'undefined') {
          setTimeout(() => { try { osc?.stop(); } catch {} }, 70);
        }
      } catch {}
      osc = null; gain = null; pan = null;
    }
  }

  // ── State ─────────────────────────────────────────────────────────
  type Interval = { startFreq: number; endFreq: number };

  let step          = $state<string>('intro');
  let currentEar    = $state<'left' | 'right'>('left');
  let sweepPos      = $state(0);
  let currentFreq   = $state(FREQ_MIN);
  let sweepElapsed  = $state(0);
  let isHolding     = $state(false);
  let isPlaying     = $state(false);
  let sweepDone     = $state(false);
  let leftIntervals  = $state<Interval[]>([]);
  let rightIntervals = $state<Interval[]>([]);
  let holdStartFreq = 0;
  let liveHoldStartPos = $state(0);

  function tick() {
    if (!audioCtx) return;
    const elapsed = audioCtx.currentTime - sweepStartCtxTime;
    sweepElapsed = elapsed;
    currentFreq  = getFreqAtTime(elapsed);
    sweepPos     = getPosForFreq(currentFreq);
    if (elapsed >= SWEEP_DURATION) {
      if (isHolding) { addInterval(holdStartFreq, FREQ_MAX); isHolding = false; }
      currentFreq = FREQ_MAX; sweepPos = 1;
      sweepDone = true; isPlaying = false;
      stopSweep();
      return;
    }
    rafId = requestAnimationFrame(tick);
  }

  function addInterval(s: number, e: number) {
    if (e <= s) return;
    const iv: Interval = { startFreq: s, endFreq: e };
    if (currentEar === 'left') leftIntervals  = [...leftIntervals,  iv];
    else                       rightIntervals = [...rightIntervals, iv];
  }

  function beginSweep() {
    initAudio();
    sweepDone = false; isHolding = false; isPlaying = true;
    sweepPos = 0; currentFreq = FREQ_MIN; sweepElapsed = 0;
    if (currentEar === 'left') leftIntervals = []; else rightIntervals = [];
    startSweep(currentEar);
  }

  function onPressHear() {
    if (sweepDone || !isPlaying) return;
    isHolding = true;
    holdStartFreq = currentFreq;
    liveHoldStartPos = sweepPos;
  }
  function onReleaseHear() {
    if (!isHolding) return;
    addInterval(holdStartFreq, currentFreq);
    isHolding = false;
  }

  function handleKeyDown(e: KeyboardEvent) {
    if (e.code !== 'Space') return;
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (step !== 'test-left' && step !== 'test-right') return;
    e.preventDefault();
    if (e.repeat) return;
    if (!isPlaying && !sweepDone) {
      beginSweep();
      return;
    }
    onPressHear();
  }

  function handleKeyUp(e: KeyboardEvent) {
    if (e.code !== 'Space') return;
    if (step !== 'test-left' && step !== 'test-right') return;
    e.preventDefault();
    onReleaseHear();
  }

  function goToRight() {
    step = 'test-right'; currentEar = 'right';
    sweepPos = 0; currentFreq = FREQ_MIN; sweepElapsed = 0;
    isPlaying = false; sweepDone = false; isHolding = false;
    rightIntervals = [];
  }
  function goToResults() { step = 'results'; }

  // ── Result helpers ────────────────────────────────────────────────
  function getHigh(ivs: Interval[]) { return ivs.reduce((m, iv) => Math.max(m, iv.endFreq), 0); }
  function getLow(ivs: Interval[])  { return ivs.length ? ivs.reduce((m, iv) => Math.min(m, iv.startFreq), FREQ_MAX) : 0; }

  function hearingAgeFromFreq(f: number): string {
    if (f >= 25000) return '~10–20';
    if (f >= 20000) return '~15–25';
    if (f >= 16000) return '~20–30';
    if (f >= 12000) return '~30–40';
    if (f >=  8000) return '~40–50';
    if (f >=  4000) return '~50–60';
    if (f >=  2000) return '~60–70';
    return '70+';
  }

  type Grade = { grade: string; interp: string; tips: string[] };
  function hearingGrade(lH: number, rH: number): Grade {
    const best = Math.max(lH, rH);
    if (best >= 20000) return { grade: 'Exceptional Hearing Range',
      interp: 'You can hear frequencies beyond the standard human range. This is rare and typically found only in very young adults or those with exceptional auditory sensitivity.',
      tips: ['Protect this exceptional range — even brief exposure to very loud sounds can cause permanent damage.',
             'Keep headphone volume below 50% when listening at length; your hearing is worth preserving.',
             'Avoid ototoxic medications when alternatives exist; discuss with your doctor.',
             'A professional audiological baseline test will help you track changes over the years.',
             'Antioxidant-rich foods (berries, leafy greens) and omega-3s support long-term cochlear health.'] };
    if (best >= 12000) return { grade: 'Excellent Hearing Range',
      interp: 'Your hearing extends well into the high-frequency range — typical for younger adults with healthy cochlear function.',
      tips: ['Wear ear protection at concerts, near power tools, and in heavy machinery environments.',
             'Follow the 60/60 rule: headphone volume below 60% for no more than 60 minutes at a stretch.',
             'Have a professional Pure Tone Audiometry test every 3–5 years as a preventive baseline.',
             'Limit exposure to ototoxic solvents and certain medications that can silently damage the inner ear.',
             'A diet rich in magnesium and antioxidants is associated with better long-term cochlear resilience.'] };
    if (best >=  8000) return { grade: 'Good Hearing Range',
      interp: 'Your hearing covers most speech-critical frequencies well. Some very high frequencies may show early age-related changes — normal at this stage.',
      tips: ['Protect your ears in noisy environments — restaurants, traffic, and crowds are louder than they feel.',
             'Over-ear headphones with passive isolation are gentler on the cochlea than in-ear buds at the same volume.',
             'An annual PTA screening will help you catch any gradual changes early, when intervention is easiest.',
             'Difficulty following speech in background noise is an early warning signal — do not ignore it.',
             'Cardiovascular health directly affects cochlear blood supply; exercise regularly and manage blood pressure.'] };
    if (best >=  4000) return { grade: 'Mild Concern — High Frequencies Affected',
      interp: 'You may be missing some high-pitched sounds. Consonants like S, F, Th and Sh can become harder to distinguish, especially in background noise.',
      tips: ['Book a professional audiological evaluation soon — early intervention gives significantly better outcomes.',
             'Face speakers during conversation; lip-reading cues supplement what the ear misses.',
             'Ask people to speak clearly rather than loudly — pace matters more than volume.',
             'Avoid further noise exposure to protect remaining cochlear hair cells in the 4–8 kHz range.',
             'Modern hearing aids for mild-to-moderate loss are discreet and can restore speech clarity very effectively.'] };
    return { grade: 'Significant Hearing Loss Indicated',
      interp: 'This screening suggests difficulty hearing frequencies critical for speech understanding. A clinical audiological evaluation is strongly recommended.',
      tips: ['Book an in-person audiometric test with an RCI-certified audiologist as soon as possible.',
             'Do not delay — untreated hearing loss is linked to cognitive decline and social isolation.',
             'Modern digital hearing aids, including rechargeable and near-invisible CIC models, can significantly restore clarity.',
             'Inform family and close contacts so they can adapt their communication style to support you.',
             'Ask your audiologist about assistive listening devices for TV, telephone, and public spaces.'] };
  }

  let leftHigh  = $derived(getHigh(leftIntervals));
  let rightHigh = $derived(getHigh(rightIntervals));
  let leftLow   = $derived(getLow(leftIntervals));
  let rightLow  = $derived(getLow(rightIntervals));
  let grade     = $derived(step === 'results' ? hearingGrade(leftHigh, rightHigh) : null as Grade | null);
  let ageLabel  = $derived(step === 'results' ? hearingAgeFromFreq(Math.max(leftHigh, rightHigh)) : '');

  function toRegions(ivs: Interval[]) {
    return ivs.map(iv => ({
      left:  getPosForFreq(iv.startFreq) * 100,
      width: (getPosForFreq(iv.endFreq) - getPosForFreq(iv.startFreq)) * 100
    }));
  }
  let leftRegions  = $derived(toRegions(leftIntervals));
  let rightRegions = $derived(toRegions(rightIntervals));
  let liveRegion   = $derived(isHolding
    ? { left: liveHoldStartPos * 100, width: Math.max(0.3, (sweepPos - liveHoldStartPos) * 100) }
    : null);

  let timerPct = $derived(Math.min((sweepElapsed / SWEEP_DURATION) * 100, 100));

  function downloadReport() { window.print(); }
  function reset() {
    stopSweep(); step = 'intro';
    sweepPos = 0; currentFreq = FREQ_MIN;
    isHolding = false; isPlaying = false; sweepDone = false;
    leftIntervals = []; rightIntervals = [];
  }
  onDestroy(() => { stopSweep(); try { audioCtx?.close(); } catch {} });

  // ── i18n ──────────────────────────────────────────────────────────
  const ui = {
    en: {
      pageTitle:      'Free Online Hearing Test',
      pageDesc:       'A pure-tone frequency sweep from 20 Hz to 30 kHz. Hold the button while you can hear the tone — test each ear in about 30 seconds and get an instant hearing age report.',
      metaTitle:      'Free Online Hearing Screening | SRI Speech & Hearing Aid Centre',
      introSub:       'Unofficial self-screening — not a clinical diagnosis',
      introTitle:     'Free Online Hearing Test',
      introBody:      'A pure sine tone sweeps continuously from 20 Hz to 30,000 Hz — the full human hearing range and beyond. Press and hold the large button for as long as you can hear the tone. Release when it goes silent. We test each ear separately. The sweep takes about 30 seconds.',
      req1:           'Headphones or earphones are required — speakers will not give accurate results',
      req2:           'Find a quiet room with minimal background noise',
      req3:           'Set your device volume to approximately 50%',
      startBtn:       'Start Hearing Test',
      setupTitle:     'Before You Begin',
      setupBody:      'Take 30 seconds to set up properly for the most accurate result.',
      setupReady:     'I Am Ready — Start Test',
      leftLabel:      'Left Ear',
      rightLabel:     'Right Ear',
      holdInstruction:'Hold the button below for as long as you can hear the tone',
      holdBtn:        'Hold While You Can Hear',
      holdActive:     'Hearing...',
      sweepStart:     'Start Sweep',
      sweeping:       'Sweeping',
      preparing:      'Ready when you are',
      complete:       'Sweep complete',
      redoLeft:       'Redo Left Ear',
      redoRight:      'Redo Right Ear',
      noIntervals:    'No audible range detected. Try increasing your volume slightly and redo the sweep.',
      leftDoneTitle:  'Left Ear Done',
      leftDoneBody:   'Your left ear sweep is complete. Now we will test your right ear.',
      startRight:     'Test Right Ear Now',
      seeResults:     'See My Results',
      resultsTitle:   'Your Hearing Screening Report',
      hearingAge:     'Estimated Hearing Age',
      leftEar:        'Left Ear',
      rightEar:       'Right Ear',
      lowestFreq:     'Lowest heard',
      highestFreq:    'Highest heard',
      tipsTitle:      'Personalised Hearing Health Tips',
      downloadBtn:    'Download Report as PDF',
      callBtn:        'Call a Specialist',
      waBtn:          'WhatsApp a Specialist',
      retakeBtn:      'Retake Test',
      returnHome:     'Return to Home',
      disclaimerTitle:'Important Medical Disclaimer',
      disclaimer:     'This test is not official or clinical and cannot be used as a diagnosis of any kind. It is an informal self-screening tool only. Please consult an RCI-certified audiologist for a professional clinical evaluation.',
      spectrumLabel:  'Frequency Spectrum — 20 Hz to 30 kHz',
      previewLabel:   'Your audible range will be highlighted here in real time',
      yourRange:      'Your audible range',
    },
    pa: {
      pageTitle:      'ਮੁਫ਼ਤ ਔਨਲਾਈਨ ਸੁਣਨ ਜਾਂਚ',
      pageDesc:       '20 Hz ਤੋਂ 30 kHz ਤੱਕ ਸ਼ੁੱਧ-ਟੋਨ ਸਵੀਪ। ਜਦੋਂ ਤੱਕ ਸੁਣਾਈ ਦੇਵੇ ਬਟਨ ਦਬਾਓ ਅਤੇ ਤੁਰੰਤ ਰਿਪੋਰਟ ਪ੍ਰਾਪਤ ਕਰੋ।',
      metaTitle:      'ਮੁਫ਼ਤ ਔਨਲਾਈਨ ਸੁਣਨ ਜਾਂਚ | SRI',
      introSub:       'ਅਣਅਧਿਕਾਰਤ ਸਵੈ-ਜਾਂਚ — ਡਾਕਟਰੀ ਨਿਦਾਨ ਨਹੀਂ',
      introTitle:     'ਮੁਫ਼ਤ ਔਨਲਾਈਨ ਸੁਣਨ ਜਾਂਚ',
      introBody:      'ਇੱਕ ਸ਼ੁੱਧ ਟੋਨ 20 Hz ਤੋਂ 30,000 Hz ਤੱਕ ਲਗਾਤਾਰ ਵੱਜਦੀ ਹੈ। ਜਦੋਂ ਤੱਕ ਸੁਣਾਈ ਦੇਵੇ ਬਟਨ ਦਬਾ ਕੇ ਰੱਖੋ — ਜਦੋਂ ਨਾ ਸੁਣੇ ਛੱਡ ਦਿਓ। ਹਰ ਕੰਨ ਵੱਖਰੇ ਤੌਰ \'ਤੇ ਜਾਂਚਿਆ ਜਾਂਦਾ ਹੈ।',
      req1:           'ਹੈੱਡਫ਼ੋਨ ਜਾਂ ਈਅਰਫ਼ੋਨ ਜ਼ਰੂਰੀ ਹਨ',
      req2:           'ਚੁੱਪ ਵਾਲੇ ਕਮਰੇ ਵਿੱਚ ਬੈਠੋ',
      req3:           'ਵੌਲਿਊਮ ਲਗਭਗ 50% ਰੱਖੋ',
      startBtn:       'ਟੈਸਟ ਸ਼ੁਰੂ ਕਰੋ',
      setupTitle:     'ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ',
      setupBody:      'ਸਹੀ ਨਤੀਜੇ ਲਈ 30 ਸਕਿੰਟ ਤਿਆਰੀ ਕਰੋ।',
      setupReady:     'ਮੈਂ ਤਿਆਰ ਹਾਂ — ਸ਼ੁਰੂ ਕਰੋ',
      leftLabel:      'ਖੱਬਾ ਕੰਨ',
      rightLabel:     'ਸੱਜਾ ਕੰਨ',
      holdInstruction:'ਜਦੋਂ ਤੱਕ ਸੁਣਾਈ ਦੇਵੇ ਹੇਠਲਾ ਬਟਨ ਦਬਾ ਕੇ ਰੱਖੋ',
      holdBtn:        'ਸੁਣਾਈ ਦਿੰਦਾ ਹੈ — ਦਬਾ ਕੇ ਰੱਖੋ',
      holdActive:     'ਸੁਣ ਰਿਹਾ ਹਾਂ...',
      sweepStart:     'ਸਵੀਪ ਸ਼ੁਰੂ ਕਰੋ',
      sweeping:       'ਚੱਲ ਰਿਹਾ ਹੈ',
      preparing:      'ਤਿਆਰ ਹੋਣ \'ਤੇ ਦਬਾਓ',
      complete:       'ਮੁਕੰਮਲ',
      redoLeft:       'ਖੱਬਾ ਦੁਬਾਰਾ',
      redoRight:      'ਸੱਜਾ ਦੁਬਾਰਾ',
      noIntervals:    'ਕੋਈ ਸੁਣਨਯੋਗ ਰੇਂਜ ਨਹੀਂ ਮਿਲੀ — ਵੌਲਿਊਮ ਵਧਾਓ।',
      leftDoneTitle:  'ਖੱਬਾ ਕੰਨ ਮੁਕੰਮਲ',
      leftDoneBody:   'ਖੱਬੇ ਕੰਨ ਦੀ ਜਾਂਚ ਹੋ ਗਈ। ਹੁਣ ਸੱਜੇ ਕੰਨ ਦੀ ਵਾਰੀ।',
      startRight:     'ਸੱਜੇ ਕੰਨ ਦਾ ਟੈਸਟ ਕਰੋ',
      seeResults:     'ਨਤੀਜੇ ਦੇਖੋ',
      resultsTitle:   'ਤੁਹਾਡੀ ਸੁਣਨ ਜਾਂਚ ਰਿਪੋਰਟ',
      hearingAge:     'ਅਨੁਮਾਨਿਤ ਉਮਰ',
      leftEar:        'ਖੱਬਾ ਕੰਨ',
      rightEar:       'ਸੱਜਾ ਕੰਨ',
      lowestFreq:     'ਸਭ ਤੋਂ ਘੱਟ',
      highestFreq:    'ਸਭ ਤੋਂ ਵੱਧ',
      tipsTitle:      'ਨਿੱਜੀ ਸਿਹਤ ਸੁਝਾਅ',
      downloadBtn:    'PDF ਡਾਊਨਲੋਡ ਕਰੋ',
      callBtn:        'ਮਾਹਰ ਨੂੰ ਕਾਲ ਕਰੋ',
      waBtn:          'ਵਟਸਐਪ ਕਰੋ',
      retakeBtn:      'ਦੁਬਾਰਾ ਟੈਸਟ',
      returnHome:     'ਘਰ ਵਾਪਸ',
      disclaimerTitle:'ਮਹੱਤਵਪੂਰਨ ਡਾਕਟਰੀ ਬੇਦਾਅਵਾ',
      disclaimer:     'ਇਹ ਟੈਸਟ ਅਧਿਕਾਰਤ ਜਾਂ ਕਲੀਨਿਕਲ ਨਹੀਂ ਹੈ ਅਤੇ ਇਸਦੀ ਵਰਤੋਂ ਕਿਸੇ ਵੀ ਕਿਸਮ ਦੇ ਨਿਦਾਨ ਵਜੋਂ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕਦੀ। ਇਹ ਸਿਰਫ ਇੱਕ ਅਣਰਸਮੀ ਸਵੈ-ਜਾਂਚ ਸਾਧਨ ਹੈ। ਸਹੀ ਨਿਦਾਨ ਲਈ ਕਿਸੇ ਯੋਗ ਆਡੀਓਲੋਜਿਸਟ ਨਾਲ ਸਲਾਹ ਕਰੋ।',
      spectrumLabel:  'ਬਾਰੰਬਾਰਤਾ ਸਪੈਕਟ੍ਰਮ',
      previewLabel:   'ਤੁਹਾਡੀ ਸੁਣਨਯੋਗ ਰੇਂਜ ਇੱਥੇ ਦਿਖਾਈ ਦੇਵੇਗੀ',
      yourRange:      'ਤੁਹਾਡੀ ਰੇਂਜ',
    },
    hi: {
      pageTitle:      'मुफ्त ऑनलाइन श्रवण जांच',
      pageDesc:       '20 Hz से 30 kHz तक शुद्ध-टोन स्वीप। जब तक सुनाई दे बटन दबाए रखें और तुरंत रिपोर्ट प्राप्त करें।',
      metaTitle:      'मुफ्त ऑनलाइन श्रवण जांच | SRI',
      introSub:       'अनौपचारिक स्व-जांच — चिकित्सा निदान नहीं',
      introTitle:     'मुफ्त ऑनलाइन श्रवण जांच',
      introBody:      'एक शुद्ध टोन 20 Hz से 30,000 Hz तक लगातार बजती है। जब तक सुनाई दे बटन दबाए रखें — जब सुनाई देना बंद हो तो छोड़ें। प्रत्येक कान की अलग से जांच होती है।',
      req1:           'हेडफोन या ईयरफोन आवश्यक हैं — स्पीकर से सटीक परिणाम नहीं मिलेंगे',
      req2:           'शांत कमरे में बैठें जहाँ शोर कम हो',
      req3:           'डिवाइस वॉल्यूम लगभग 50% पर सेट करें',
      startBtn:       'परीक्षण शुरू करें',
      setupTitle:     'शुरू करने से पहले',
      setupBody:      'सटीक परिणाम के लिए 30 सेकंड में तैयारी करें।',
      setupReady:     'मैं तैयार हूं — शुरू करें',
      leftLabel:      'बायां कान',
      rightLabel:     'दायां कान',
      holdInstruction:'जब तक टोन सुनाई दे नीचे दिया बटन दबाए रखें',
      holdBtn:        'सुनाई दे रहा है — दबाए रखें',
      holdActive:     'सुन रहा हूं...',
      sweepStart:     'स्वीप शुरू करें',
      sweeping:       'चल रहा है',
      preparing:      'तैयार होने पर दबाएं',
      complete:       'पूर्ण',
      redoLeft:       'बायां दोबारा',
      redoRight:      'दायां दोबारा',
      noIntervals:    'कोई श्रव्य सीमा नहीं मिली — वॉल्यूम बढ़ाएं।',
      leftDoneTitle:  'बायां कान पूर्ण',
      leftDoneBody:   'बाएं कान की जांच हो गई। अब दाएं कान की बारी।',
      startRight:     'दाएं कान का परीक्षण करें',
      seeResults:     'परिणाम देखें',
      resultsTitle:   'आपकी श्रवण जांच रिपोर्ट',
      hearingAge:     'अनुमानित श्रवण आयु',
      leftEar:        'बायां कान',
      rightEar:       'दायां कान',
      lowestFreq:     'सबसे कम',
      highestFreq:    'सबसे अधिक',
      tipsTitle:      'व्यक्तिगत सुझाव',
      downloadBtn:    'रिपोर्ट PDF डाउनलोड करें',
      callBtn:        'विशेषज्ञ को कॉल करें',
      waBtn:          'WhatsApp करें',
      retakeBtn:      'दोबारा दें',
      returnHome:     'होम पर वापस',
      disclaimerTitle:'महत्वपूर्ण चिकित्सा अस्वीकरण',
      disclaimer:     'यह परीक्षण आधिकारिक या नैदानिक (क्लिनिकल) नहीं है और इसका उपयोग किसी भी प्रकार के निदान के रूप में नहीं किया जा सकता है। यह केवल एक अनौपचारिक स्व-जांच उपकरण है। सटीक निदान के लिए किसी योग्य ऑडियोलॉजिस्ट से परामर्श लें।',
      spectrumLabel:  'आवृत्ति स्पेक्ट्रम',
      previewLabel:   'आपकी श्रव्य सीमा यहाँ दिखाई देगी',
      yourRange:      'आपकी सीमा',
    }
  };

  let T = $derived(ui[lang]);

  // Example preview regions for the intro (static demo: ~300Hz–14kHz highlighted)
  const PREVIEW_REGION = {
    left:  getPosForFreq(300) * 100,
    width: (getPosForFreq(14000) - getPosForFreq(300)) * 100
  };
</script>

<svelte:head>
  <title>{T.metaTitle}</title>
  <meta name="description" content={T.pageDesc} />
  <meta property="og:title"       content={T.metaTitle} />
  <meta property="og:description" content={T.pageDesc} />
  {@html `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `https://www.srihearing.in${getLangUrl('/', lang)}`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": T.pageTitle,
        "item": `https://www.srihearing.in${getLangUrl('/hearing-test', lang)}`
      }
    ]
  })}<\/script>`}
</svelte:head>

<svelte:window onkeydown={handleKeyDown} onkeyup={handleKeyUp} onblur={onReleaseHear} />

<div class="ht-page" class:is-standalone={isStandalone}>
  <div class="sr-only" aria-live="polite" role="status">
    {#if step === 'transition'}{T.leftDoneTitle}. {T.leftDoneBody}{/if}
    {#if step === 'results'}{T.resultsTitle}{/if}
  </div>
  {#if isStandalone}
    <header class="ht-standalone-header">
      <a href={localizeLink('/', lang)} class="ht-standalone-logo">
        <img src="/logo.png" alt="SRI logo" class="ht-standalone-logo-img" />
        <span class="ht-standalone-logo-name">SRI Speech & Hearing</span>
      </a>
      <div class="ht-standalone-nav">
        <div class="ht-standalone-langs">
          <a href="{getLangUrl($page.url.pathname, 'en')}?standalone=true" class:active={lang === 'en'}>EN</a>
          <span>&bull;</span>
          <a href="{getLangUrl($page.url.pathname, 'pa')}?standalone=true" class:active={lang === 'pa'}>ਪੰਜਾਬੀ</a>
          <span>&bull;</span>
          <a href="{getLangUrl($page.url.pathname, 'hi')}?standalone=true" class:active={lang === 'hi'}>हिंदी</a>
        </div>
        <a href={localizeLink('/', lang)} class="btn btn-outline" style="min-height: 36px; height: 36px; padding: 0 0.875rem; font-size: 0.75rem;">Full Website</a>
      </div>
    </header>
  {/if}
  <div class="ht-wrap">

    <!-- ══════════════════════════════════════════════════════════
         INTRO
    ═══════════════════════════════════════════════════════════════ -->
    {#if step === 'intro'}
    <div class="ht-clean-intro">
      <div class="ht-clean-bg-wave" aria-hidden="true">
        <svg viewBox="0 0 1200 220" fill="none" preserveAspectRatio="none">
          <path d="M0 130 C160 40, 260 200, 440 120 C620 40, 760 200, 960 110 C1080 55, 1140 90, 1200 120" stroke="rgba(0, 119, 200, 0.14)" stroke-width="2" />
          <path d="M0 145 C180 55, 290 210, 470 130 C640 50, 780 210, 980 125 C1100 70, 1150 105, 1200 135" stroke="rgba(143, 26, 194, 0.10)" stroke-width="1.5" />
          <path d="M0 115 C140 30, 240 185, 420 105 C600 25, 740 185, 940 95 C1060 40, 1130 75, 1200 105" stroke="rgba(0, 158, 227, 0.12)" stroke-width="1.5" />
        </svg>
      </div>

      <h1 class="ht-clean-title">{T.introTitle}</h1>
      <p class="ht-clean-sub">
        {lang === 'pa' ? 'ਕੁਝ ਹੀ ਸਕਿੰਟਾਂ ਵਿੱਚ ਆਪਣੀ ਸੁਣਨ ਸ਼ਕਤੀ ਦੀ ਜਾਂਚ ਕਰੋ।' : lang === 'hi' ? 'कुछ ही सेकंड में अपनी सुनने की क्षमता की जांच करें।' : 'Check your hearing in just a few seconds'}
      </p>

      <div class="ht-clean-ear-wrap" aria-hidden="true">
        <div class="ht-clean-ear-ring">
          <div class="ht-clean-ear-inner">
            <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 26a13 13 0 1 1 25.5 3.5c-1.5 9-10 10.5-11 19a6.5 6.5 0 0 1-12.5 1.5"/>
              <path d="M25 27a6.5 6.5 0 0 1 12.5 2c-.6 3.8-4 5-5 8.5"/>
              <path d="M47 22a14 14 0 0 1 0 18" stroke-width="2.6"/>
              <path d="M52 17a20 20 0 0 1 0 28" stroke-width="2.2"/>
            </svg>
          </div>
        </div>
      </div>

      <div class="ht-clean-card">
        <div class="ht-clean-step">
          <div class="ht-clean-step-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 18v-6a9 9 0 0 1 18 0v6"/>
              <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/>
              <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>
            </svg>
          </div>
          <strong>{lang === 'pa' ? 'ਹੈੱਡਫ਼ੋਨ ਵਰਤੋ' : lang === 'hi' ? 'हेडफ़ोन का उपयोग करें' : 'Use Headphones'}</strong>
          <span>{lang === 'pa' ? 'ਵਧੀਆ ਨਤੀਜਿਆਂ ਲਈ ਹੈੱਡਫ਼ੋਨ ਵਰਤੋ।' : lang === 'hi' ? 'बेहतर परिणामों के लिए हेडफ़ोन पहनें।' : 'For the best results, use headphones.'}</span>
        </div>

        <div class="ht-clean-divider" aria-hidden="true"></div>

        <div class="ht-clean-step">
          <div class="ht-clean-step-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
            </svg>
          </div>
          <strong>{lang === 'pa' ? 'ਆਰਾਮਦਾਇਕ ਵੌਲਿਊਮ ਰੱਖੋ' : lang === 'hi' ? 'आरामदायक वॉल्यूम रखें' : 'Set a Comfortable Volume'}</strong>
          <span>{lang === 'pa' ? 'ਵੌਲਿਊਮ ਨੂੰ ਆਮ ਪੱਧਰ ਤੇ ਰੱਖੋ।' : lang === 'hi' ? 'वॉल्यूम को आरामदायक स्तर पर रखें।' : 'Keep the volume at a comfortable level.'}</span>
        </div>

        <div class="ht-clean-divider" aria-hidden="true"></div>

        <div class="ht-clean-step">
          <div class="ht-clean-step-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="9.5"/>
              <polyline points="12 7 12 12 15.5 14"/>
            </svg>
          </div>
          <strong>{lang === 'pa' ? 'ਧਿਆਨ ਨਾਲ ਸੁਣੋ' : lang === 'hi' ? 'ध्यान से सुनें' : 'Focus and Listen'}</strong>
          <span>{lang === 'pa' ? 'ਸ਼ੁਰੂ ਦਬਾਓ ਅਤੇ ਆਵਾਜ਼ਾਂ ਧਿਆਨ ਨਾਲ ਸੁਣੋ।' : lang === 'hi' ? 'स्टार्ट दबाएं और ध्वनियों को ध्यान से सुनें।' : 'Press start and listen to the tones carefully.'}</span>
        </div>
      </div>

      <button
        type="button"
        class="ht-clean-cta"
        id="ht-start-btn"
        onclick={() => {
          initAudio();
          step = currentEar === 'right' ? 'test-right' : 'test-left';
        }}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>
        <span>{lang === 'pa' ? 'ਸੁਣਨ ਟੈਸਟ ਸ਼ੁਰੂ ਕਰੋ' : lang === 'hi' ? 'श्रवण परीक्षण शुरू करें' : 'Start Hearing Test'}</span>
      </button>

      <div class="ht-clean-trust">
        <span class="ht-clean-trust-line" aria-hidden="true"></span>
        <span class="ht-clean-trust-text">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            <polyline points="9 12 11 14 15 10"/>
          </svg>
          {lang === 'pa' ? 'ਇਹ ਟੈਸਟ ਤੇਜ਼, ਸੁਰੱਖਿਅਤ ਅਤੇ ਬਿਲਕੁਲ ਮੁਫ਼ਤ ਹੈ।' : lang === 'hi' ? 'यह परीक्षण तेज़, सुरक्षित और पूरी तरह मुफ्त है।' : 'This test is quick, safe and completely free.'}
        </span>
        <span class="ht-clean-trust-line" aria-hidden="true"></span>
      </div>
    </div>

    <!-- Bottom Shield Disclaimer Banner -->
    <div class="ht-mock-disclaimer">
      <div class="ht-mock-shield" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-1.06 13.54L7.4 12l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41-5.64 5.66z"/></svg>
      </div>
      <div class="ht-mock-divider" aria-hidden="true"></div>
      <p>{lang === 'pa' ? 'ਇਹ ਟੈਸਟ ਸਿਰਫ਼ ਜਾਣਕਾਰੀ ਲਈ ਹੈ ਅਤੇ ਡਾਕਟਰੀ ਨਿਦਾਨ ਨਹੀਂ ਹੈ।' : lang === 'hi' ? 'यह परीक्षण केवल जानकारी के लिए है और चिकित्सीय निदान नहीं है।' : 'This test is for informational purposes only and not a medical diagnosis.'}</p>
    </div>
    {/if}

    <!-- ══════════════════════════════════════════════════════════
         SETUP
    ═══════════════════════════════════════════════════════════════ -->
    {#if step === 'setup'}
    <div class="ht-card" id="ht-setup">
      <div class="ht-step-label"><div class="ht-step-dot"></div>Setup</div>
      <h2 class="t-h2" style="margin-bottom:0.5rem;">{T.setupTitle}</h2>
      <p class="t-body" style="margin-bottom:1.75rem;">{T.setupBody}</p>
      <ul class="ht-checklist">
        <li><div class="ht-check-ic active"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>Put on your headphones or earphones</li>
        <li><div class="ht-check-ic active"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>Move to a quiet room — turn off background noise sources</li>
        <li><div class="ht-check-ic active"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>Set your device volume to approximately 50%</li>
        <li><div class="ht-check-ic active"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>Left ear first (~30 sec), then right ear (~30 sec)</li>
      </ul>
      <div style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-top:1.75rem;">
        <button class="btn btn-green btn-lg" onclick={() => { step = 'test-left'; currentEar = 'left'; }} id="ht-begin-btn">{T.setupReady}</button>
        <button class="btn btn-outline" onclick={() => step = 'intro'}>Back</button>
      </div>
    </div>
    {/if}

    <!-- ══════════════════════════════════════════════════════════
         SWEEP TEST
    ═══════════════════════════════════════════════════════════════ -->
    {#if step === 'test-left' || step === 'test-right'}
    <div class="ht-test-wrap ht-active-shell" id="ht-test">
      <div class="ht-active-wave" aria-hidden="true">
        <svg viewBox="0 0 1200 220" fill="none" preserveAspectRatio="none">
          <path d="M0 120 C200 40, 340 200, 560 110 C780 20, 940 190, 1200 95" stroke="rgba(0, 119, 200, 0.14)" stroke-width="2" />
          <path d="M0 140 C220 60, 360 210, 580 125 C800 40, 960 205, 1200 115" stroke="rgba(143, 26, 194, 0.08)" stroke-width="1.5" />
        </svg>
      </div>

      <!-- Top-right ear progress ring + centered headline -->
      <div class="ht-active-head">
        <div class="ht-active-titles">
          <h2 class="ht-active-title">
            <span class="ht-active-accent">{lang === 'pa' ? 'ਸੁਣੋ' : lang === 'hi' ? 'सुनें' : 'Listen'}</span>
            {lang === 'pa' ? 'ਆਵਾਜ਼ ਨੂੰ' : lang === 'hi' ? 'ध्वनि को' : 'for the tone'}
          </h2>
          <p class="ht-active-sub">
            {lang === 'pa' ? 'ਵੱਖ-ਵੱਖ ਫ੍ਰੀਕੁਐਂਸੀ ਤੇ ਹਲਕੀ ਆਵਾਜ਼ ਵੱਜੇਗੀ। ਸੁਣਾਈ ਦੇਣ ਤੱਕ ਬਟਨ ਦਬਾ ਕੇ ਰੱਖੋ।' : lang === 'hi' ? 'विभिन्न आवृत्तियों पर हल्की ध्वनि बजेगी। सुनाई देने तक बटन दबाकर रखें।' : 'A soft tone will play across frequencies. Hold the button while you hear it.'}
          </p>
        </div>

        <div class="ht-active-ring-box" aria-label="Ear progress">
          <div class="ht-active-ring">
            <svg viewBox="0 0 44 44">
              <circle cx="22" cy="22" r="19" fill="none" stroke="rgba(0, 119, 200, 0.14)" stroke-width="3.5" />
              <circle
                cx="22"
                cy="22"
                r="19"
                fill="none"
                stroke="#0077C8"
                stroke-width="3.5"
                stroke-dasharray="119.38"
                stroke-dashoffset={119.38 * (1 - (currentEar === 'left' ? 0.5 : 1))}
                stroke-linecap="round"
                transform="rotate(-90 22 22)"
              />
            </svg>
            <span class="ht-active-ring-text">{currentEar === 'left' ? '1/2' : '2/2'}</span>
          </div>
          <span class="ht-active-ring-label">{currentEar === 'left' ? T.leftLabel : T.rightLabel}</span>
        </div>
      </div>

      <!-- Open vertical-bar waveform audio meter (non-boxed, floating cursor pill) -->
      <div class="ht-wave-meter" role="img" aria-label={T.spectrumLabel}>
        <div class="ht-wave-bars">
          {#each Array(41) as _, i}
            {@const pos = i / 40}
            {@const distFromCenter = Math.abs(pos - 0.5) * 2}
            {@const envelope = Math.pow(Math.max(0, 1 - distFromCenter), 0.72)}
            {@const ripple = 0.78 + 0.22 * Math.abs(Math.sin(i * 0.92))}
            {@const baseH = Math.max(8, Math.round(envelope * ripple * 100))}
            {@const isPassed = (isPlaying || sweepDone) && pos <= sweepPos}
            {@const isNear = isPlaying && Math.abs(pos - sweepPos) < 0.065}
            <span
              class="ht-wave-bar"
              class:passed={isPassed}
              class:near={isNear}
              style="height: {baseH}%;"
            ></span>
          {/each}

          {#if isPlaying || sweepDone}
            <div class="ht-wave-cursor" class:done={sweepDone} style="left:{Math.min(98, Math.max(2, sweepPos*100))}%">
              <span class="ht-cursor-pill" class:done={sweepDone}>
                {fmtHz(currentFreq)}
              </span>
            </div>
          {:else}
            <div class="ht-wave-idle-pill">
              <span>{lang === 'pa' ? 'ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਤਿਆਰ' : lang === 'hi' ? 'शुरू करने के लिए तैयार' : 'Ready to sweep'}</span>
            </div>
          {/if}
        </div>
        <div class="ht-wave-axis">
          {#each MARKERS as m}
            <div class="ht-wave-mk" style="left:{getPosForFreq(m)*100}%">{fmtMarker(m)}</div>
          {/each}
        </div>
      </div>

      <!-- Minimal inline status line (no redundant Hz box) -->
      <div class="ht-status-strip">
        <span class="ht-status-dot" class:playing={isPlaying} class:done={sweepDone} aria-hidden="true"></span>
        <span class="ht-status-text">
          {#if sweepDone}
            {T.complete}
          {:else if isPlaying}
            {T.sweeping}&hellip; <strong>{Math.round(timerPct)}%</strong>
          {:else}
            {T.preparing}
          {/if}
        </span>
      </div>

      <!-- Hold button area -->
      <div class="ht-hold-area">
        {#if !sweepDone}
          {#if !isPlaying}
            <button class="btn btn-green btn-lg ht-sweep-start-btn" onclick={beginSweep} id="ht-sweep-start-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:20px;height:20px;"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              {T.sweepStart}
            </button>
          {:else}
            <p class="ht-hold-instruction">{T.holdInstruction}</p>
            <div class="ht-hold-circle-wrap {isHolding ? 'is-holding' : ''}">
              <div class="ht-hold-ring r1"></div>
              <div class="ht-hold-ring r2"></div>
              <div class="ht-hold-ring r3"></div>
              <button
                class="ht-hold-btn {isHolding ? 'holding' : ''}"
                onmousedown={onPressHear}
                onmouseup={onReleaseHear}
                onmouseleave={onReleaseHear}
                ontouchstart={(e) => { e.preventDefault(); onPressHear(); }}
                ontouchend={(e) => { e.preventDefault(); onReleaseHear(); }}
                ontouchcancel={(e) => { e.preventDefault(); onReleaseHear(); }}
                id="ht-hold-btn"
                aria-label="Hold while you can hear the tone"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="ht-hold-btn-icon"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>
                <span class="ht-hold-btn-text">{isHolding ? T.holdActive : T.holdBtn}</span>
              </button>
            </div>
          {/if}
        {:else}
          <!-- Sweep done — show next actions -->
          {#if (currentEar === 'left' ? leftIntervals : rightIntervals).length === 0}
            <p class="ht-no-range-msg">{T.noIntervals}</p>
          {/if}
          <div class="ht-next-actions">
            {#if currentEar === 'left'}
              <button class="btn btn-green btn-lg" onclick={goToRight} id="ht-next-ear-btn">{T.startRight}</button>
              <button class="btn btn-outline" onclick={beginSweep}>{T.redoLeft}</button>
            {:else}
              <button class="btn btn-green btn-lg" onclick={goToResults} id="ht-see-results-btn">{T.seeResults}</button>
              <button class="btn btn-outline" onclick={beginSweep}>{T.redoRight}</button>
            {/if}
          </div>
        {/if}
      </div>
    </div>
    {/if}

    <!-- ══════════════════════════════════════════════════════════
         RESULTS
    ═══════════════════════════════════════════════════════════════ -->
    {#if step === 'results' && grade}
    <div class="ht-results-wrap" id="ht-results">

      <!-- Clean centered completion hero (matching reference) -->
      <div class="ht-res-hero">
        <div class="ht-res-check" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h1 class="ht-res-title">
          {lang === 'pa' ? 'ਤੁਹਾਡਾ ਸੁਣਨ ਟੈਸਟ ਪੂਰਾ ਹੋ ਗਿਆ!' : lang === 'hi' ? 'आपका श्रवण परीक्षण पूरा हुआ!' : 'Your Hearing Test is Complete!'}
        </h1>
        <p class="ht-res-sub">{grade.grade} — {grade.interp}</p>

        <div class="ht-res-age-pill">
          <div class="ht-res-age-ic" aria-hidden="true">
            <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 25a13 13 0 1 1 25.5 3.5c-1.5 9-10 10.5-11 19a6.5 6.5 0 0 1-12.5 1.5"/>
              <path d="M29 26a6.5 6.5 0 0 1 12.5 2c-.6 3.8-4 5-5 8.5"/>
            </svg>
          </div>
          <span class="ht-res-age-sep" aria-hidden="true"></span>
          <div class="ht-res-age-text">
            <span class="ht-res-age-lbl">{T.hearingAge}</span>
            <strong class="ht-res-age-val">{ageLabel}</strong>
          </div>
        </div>

        <p class="ht-res-thanks">
          {lang === 'pa' ? 'ਟੈਸਟ ਲੈਣ ਲਈ ਧੰਨਵਾਦ।' : lang === 'hi' ? 'परीक्षण लेने के लिए धन्यवाद।' : 'Thank you for taking the test.'}
        </p>

        <button class="ht-res-dl-btn btn-print-hide" onclick={downloadReport} id="ht-download-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          <span>{T.downloadBtn}</span>
        </button>

        <button class="ht-res-retake btn-print-hide" onclick={reset} id="ht-retake-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
            <polyline points="21 3 21 8 16 8" />
          </svg>
          <span>{T.retakeBtn}</span>
        </button>
      </div>

      <!-- Disclaimer -->
      <div class="ht-disclaimer-alert" style="margin: 1rem 0 1.75rem;">
        <div class="ht-disclaimer-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        </div>
        <div class="ht-disclaimer-content">
          <strong>{T.disclaimerTitle}</strong>
          <p>{T.disclaimer}</p>
        </div>
      </div>

      <!-- Ear range visualisations and combined bar graph -->
      <div class="ht-ears-section">
        <h3 class="t-h3" style="margin-bottom:1.5rem; text-align:center;">Your Audible Frequency Range</h3>

        <!-- Textual stats side-by-side -->
        <div class="ht-result-stats-row">
          <div class="ht-result-stat-box left">
            <span class="ht-result-ear-label left">{T.leftEar}</span>
            <div class="ht-stat-vals">
              <div class="ht-stat-val"><span>{T.lowestFreq}:</span> <strong>{leftLow > 0 ? fmtHz(leftLow) : '—'}</strong></div>
              <div class="ht-stat-val"><span>{T.highestFreq}:</span> <strong>{leftHigh > 0 ? fmtHz(leftHigh) : '—'}</strong></div>
            </div>
          </div>
          <div class="ht-result-stat-box right">
            <span class="ht-result-ear-label right">{T.rightEar}</span>
            <div class="ht-stat-vals">
              <div class="ht-stat-val"><span>{T.lowestFreq}:</span> <strong>{rightLow > 0 ? fmtHz(rightLow) : '—'}</strong></div>
              <div class="ht-stat-val"><span>{T.highestFreq}:</span> <strong>{rightHigh > 0 ? fmtHz(rightHigh) : '—'}</strong></div>
            </div>
          </div>
        </div>

        <!-- Combined Bar Graph -->
        <div class="ht-chart-card">
          <div class="ht-chart-header">
            <h4 class="ht-chart-title">Audible Frequencies Response</h4>
            <div class="ht-chart-legend">
              <div class="ht-legend-item"><span class="ht-legend-color left"></span> {T.leftEar}</div>
              <div class="ht-legend-item"><span class="ht-legend-color right"></span> {T.rightEar}</div>
            </div>
          </div>
          
          <div class="ht-chart-body">
            <div class="ht-chart-y-axis">
              <span class="ht-y-label positive">Heard</span>
              <span class="ht-y-label negative">Silent</span>
            </div>
            
            <div class="ht-chart-bars">
              {#each BAR_FREQS as freq}
                {@const leftHeard = isFreqHeard(freq, leftIntervals)}
                {@const rightHeard = isFreqHeard(freq, rightIntervals)}
                <div class="ht-chart-column">
                  <div class="ht-column-bars">
                    <!-- Left Bar -->
                    <div class="ht-bar left" class:heard={leftHeard} style="height: {leftHeard ? '100%' : '15%'}" title="{T.leftEar}: {fmtHz(freq)} - {leftHeard ? 'Heard' : 'Unheard'}"></div>
                    <!-- Right Bar -->
                    <div class="ht-bar right" class:heard={rightHeard} style="height: {rightHeard ? '100%' : '15%'}" title="{T.rightEar}: {fmtHz(freq)} - {rightHeard ? 'Heard' : 'Unheard'}"></div>
                  </div>
                  <span class="ht-column-label">{fmtMarker(freq)}</span>
                </div>
              {/each}
            </div>
          </div>
        </div>
      </div>

      <!-- Tips -->
      <div class="ht-tips">
        <h4>{T.tipsTitle}</h4>
        <ul>
          {#each grade.tips as tip}
          <li><div class="ht-tips-dot"></div><span>{tip}</span></li>
          {/each}
        </ul>
      </div>

      <!-- Secondary Clinic CTAs -->
      <div class="ht-cta-group btn-print-hide">
        <a href="tel:+917986029544" class="btn btn-outline" id="ht-call-btn">{T.callBtn}</a>
        <a href="https://wa.me/917986029544?text=Hello%2C+I+just+took+the+online+hearing+sweep+test+and+would+like+a+specialist+consultation." target="_blank" rel="noopener noreferrer" class="btn btn-green" id="ht-wa-btn">{T.waBtn}</a>
      </div>

      <div style="text-align:center; margin-top:2rem;" class="btn-print-hide">
        <a href={localizeLink('/', lang)} class="t-small" style="color:var(--muted); text-decoration:underline; text-underline-offset:3px;">{T.returnHome}</a>
      </div>
    </div>
    {/if}

  </div>
</div>

<style>
  .ht-clean-intro {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 2.5rem 1rem 2rem;
    overflow: hidden;
  }
  .ht-clean-bg-wave {
    position: absolute;
    left: 0;
    right: 0;
    top: 135px;
    height: 220px;
    pointer-events: none;
    z-index: 0;
  }
  .ht-clean-bg-wave svg {
    width: 100%;
    height: 100%;
  }
  .ht-clean-title {
    position: relative;
    z-index: 1;
    margin: 0 0 0.65rem;
    font-size: clamp(2.1rem, 5vw, 3.35rem);
    font-weight: 800;
    letter-spacing: -0.025em;
    color: #121a2b;
  }
  .ht-clean-sub {
    position: relative;
    z-index: 1;
    margin: 0 0 2rem;
    font-size: 1.15rem;
    color: #3f4a5f;
  }
  .ht-clean-ear-wrap {
    position: relative;
    z-index: 1;
    margin-bottom: 2.25rem;
  }
  .ht-clean-ear-ring {
    width: 162px;
    height: 162px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0, 119, 200, 0.08) 0%, rgba(143, 26, 194, 0.06) 65%, transparent 72%);
    border: 2px solid rgba(0, 119, 200, 0.16);
    display: grid;
    place-items: center;
    box-shadow: 0 12px 32px rgba(0, 119, 200, 0.12);
  }
  .ht-clean-ear-inner {
    width: 122px;
    height: 122px;
    border-radius: 50%;
    background: #ffffff;
    border: 1.5px solid rgba(0, 119, 200, 0.18);
    display: grid;
    place-items: center;
    color: #0077c8;
  }
  .ht-clean-ear-inner svg {
    width: 64px;
    height: 64px;
  }
  .ht-clean-card {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 920px;
    background: #ffffff;
    border: 1px solid rgba(0, 119, 200, 0.14);
    border-radius: 20px;
    box-shadow: 0 12px 32px rgba(18, 26, 43, 0.06);
    padding: 1.85rem 1.5rem;
    display: grid;
    grid-template-columns: 1fr 1px 1fr 1px 1fr;
    align-items: center;
    gap: 1.25rem;
    margin-bottom: 2.25rem;
  }
  .ht-clean-divider {
    width: 1px;
    height: 82px;
    background: rgba(18, 26, 43, 0.1);
  }
  .ht-clean-step {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.45rem;
    padding: 0 0.5rem;
  }
  .ht-clean-step-ic {
    width: 44px;
    height: 44px;
    display: grid;
    place-items: center;
    color: #0077c8;
    margin-bottom: 0.15rem;
  }
  .ht-clean-step-ic svg {
    width: 34px;
    height: 34px;
  }
  .ht-clean-step strong {
    font-size: 1.05rem;
    font-weight: 700;
    color: #121a2b;
  }
  .ht-clean-step span {
    font-size: 0.9rem;
    line-height: 1.45;
    color: #5e6b82;
    max-width: 220px;
  }
  .ht-clean-cta {
    position: relative;
    z-index: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    min-width: 310px;
    padding: 1.1rem 2.5rem;
    border-radius: 999px;
    background: linear-gradient(90deg, #0077c8 0%, #0062a8 100%);
    color: #ffffff;
    font-size: 1.25rem;
    font-weight: 700;
    box-shadow: 0 12px 28px rgba(0, 119, 200, 0.34);
    transition: transform 0.16s ease, box-shadow 0.16s ease;
    margin-bottom: 1.75rem;
  }
  .ht-clean-cta:hover {
    transform: translateY(-2px);
    box-shadow: 0 16px 34px rgba(0, 119, 200, 0.44);
  }
  .ht-clean-cta svg {
    width: 22px;
    height: 22px;
  }
  .ht-clean-trust {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 760px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
  }
  .ht-clean-trust-line {
    flex: 1;
    height: 1px;
    background: rgba(18, 26, 43, 0.12);
  }
  .ht-clean-trust-text {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 0.92rem;
    color: #3f4a5f;
    white-space: nowrap;
  }
  .ht-clean-trust-text svg {
    width: 18px;
    height: 18px;
    color: #0077c8;
  }
  @media (max-width: 760px) {
    .ht-clean-card {
      grid-template-columns: 1fr;
      gap: 1.5rem;
      padding: 1.5rem 1.25rem;
    }
    .ht-clean-divider {
      width: 60%;
      height: 1px;
      margin: 0 auto;
    }
    .ht-clean-cta {
      width: 100%;
      min-width: 0;
    }
    .ht-clean-trust-line {
      display: none;
    }
    .ht-clean-trust-text {
      white-space: normal;
      text-align: center;
    }
  }

  /* Active Test Shell — open, non-boxed UI */
  .ht-active-shell {
    position: relative;
    overflow: visible;
    padding: 1.75rem 1rem 2.25rem;
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    max-width: 920px;
    margin: 0 auto;
  }
  .ht-wave-meter {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 820px;
    margin: 2.85rem auto 1.35rem;
    padding: 0 0.75rem;
    background: transparent;
    border: none;
  }
  .ht-wave-bars {
    position: relative;
    height: 120px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 5px;
    overflow: visible;
  }
  .ht-wave-bar {
    flex: 1;
    max-width: 7px;
    min-width: 3px;
    border-radius: 999px;
    background: rgba(0, 119, 200, 0.16);
    transition: background 0.18s ease, transform 0.18s ease, box-shadow 0.18s ease;
  }
  .ht-wave-bar.passed {
    background: linear-gradient(180deg, #009ee3 0%, #0077c8 100%);
    opacity: 0.9;
  }
  .ht-wave-bar.near {
    background: linear-gradient(180deg, #8f1ac2 0%, #0077c8 100%);
    transform: scaleY(1.16);
    box-shadow: 0 0 14px rgba(0, 119, 200, 0.36);
    opacity: 1;
  }
  .ht-wave-cursor {
    position: absolute;
    top: -10px;
    bottom: -10px;
    width: 2.5px;
    border-radius: 999px;
    background: #0077c8;
    box-shadow: 0 0 12px rgba(0, 119, 200, 0.5);
    transform: translateX(-50%);
    pointer-events: none;
    transition: left 0.08s linear;
  }
  .ht-wave-cursor.done {
    background: #16794f;
    box-shadow: 0 0 12px rgba(22, 121, 79, 0.45);
  }
  .ht-cursor-pill {
    position: absolute;
    top: -36px;
    left: 50%;
    transform: translateX(-50%);
    display: inline-flex;
    align-items: center;
    padding: 0.28rem 0.85rem;
    border-radius: 999px;
    background: #0077c8;
    color: #ffffff;
    font-size: 0.82rem;
    font-weight: 700;
    letter-spacing: 0.01em;
    white-space: nowrap;
    box-shadow: 0 6px 16px rgba(0, 119, 200, 0.32);
  }
  .ht-cursor-pill.done {
    background: #16794f;
    box-shadow: 0 6px 16px rgba(22, 121, 79, 0.3);
  }
  .ht-wave-idle-pill {
    position: absolute;
    top: -34px;
    left: 50%;
    transform: translateX(-50%);
    padding: 0.25rem 0.85rem;
    border-radius: 999px;
    background: #eef6fd;
    border: 1px solid rgba(0, 119, 200, 0.2);
    color: #0062a8;
    font-size: 0.78rem;
    font-weight: 700;
    white-space: nowrap;
  }
  .ht-wave-axis {
    position: relative;
    height: 22px;
    margin-top: 0.9rem;
  }
  .ht-wave-mk {
    position: absolute;
    transform: translateX(-50%);
    font-size: 0.72rem;
    font-weight: 600;
    color: #6b788f;
    white-space: nowrap;
  }
  .ht-status-strip {
    position: relative;
    z-index: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    margin: 0 auto 1.25rem;
    font-size: 0.92rem;
    color: #3f4a5f;
    width: 100%;
  }
  .ht-status-strip strong {
    color: #0077c8;
    font-variant-numeric: tabular-nums;
  }
  .ht-status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #94a3b8;
  }
  .ht-status-dot.playing {
    background: #0077c8;
    box-shadow: 0 0 0 4px rgba(0, 119, 200, 0.16);
  }
  .ht-status-dot.done {
    background: #16794f;
    box-shadow: 0 0 0 4px rgba(22, 121, 79, 0.16);
  }
  .ht-active-wave {
    position: absolute;
    left: 0;
    right: 0;
    top: 40px;
    height: 200px;
    pointer-events: none;
    z-index: 0;
  }
  .ht-active-wave svg {
    width: 100%;
    height: 100%;
  }
  .ht-active-head {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1.5rem;
    text-align: center;
    margin-bottom: 1.5rem;
  }
  .ht-active-titles {
    max-width: 540px;
  }
  .ht-active-title {
    margin: 0 0 0.45rem;
    font-size: clamp(1.85rem, 4.2vw, 2.75rem);
    font-weight: 800;
    letter-spacing: -0.025em;
    color: #121a2b;
  }
  .ht-active-accent {
    color: #0077c8;
  }
  .ht-active-sub {
    margin: 0;
    font-size: 1rem;
    line-height: 1.5;
    color: #3f4a5f;
  }
  .ht-active-ring-box {
    position: absolute;
    right: 0;
    top: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.25rem;
  }
  .ht-active-ring {
    position: relative;
    width: 58px;
    height: 58px;
    display: grid;
    place-items: center;
  }
  .ht-active-ring svg {
    width: 58px;
    height: 58px;
  }
  .ht-active-ring-text {
    position: absolute;
    font-size: 0.85rem;
    font-weight: 800;
    color: #121a2b;
  }
  .ht-active-ring-label {
    font-size: 0.72rem;
    font-weight: 700;
    color: #5e6b82;
  }
  @media (max-width: 720px) {
    .ht-active-head {
      flex-direction: column;
      gap: 0.9rem;
    }
    .ht-active-ring-box {
      position: static;
    }
  }

  /* Clean centered Results Hero */
  .ht-res-hero {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 2rem 1rem 2.25rem;
  }
  .ht-res-check {
    width: 108px;
    height: 108px;
    border-radius: 50%;
    background: #eef6fd;
    border: 4px solid rgba(0, 119, 200, 0.35);
    display: grid;
    place-items: center;
    color: #0077c8;
    box-shadow: 0 10px 28px rgba(0, 119, 200, 0.14);
    margin-bottom: 1.5rem;
  }
  .ht-res-check svg {
    width: 48px;
    height: 48px;
  }
  .ht-res-title {
    margin: 0 0 0.6rem;
    font-size: clamp(1.85rem, 4.5vw, 2.85rem);
    font-weight: 800;
    letter-spacing: -0.025em;
    color: #121a2b;
  }
  .ht-res-sub {
    margin: 0 0 1.75rem;
    font-size: 1.12rem;
    line-height: 1.5;
    color: #3f4a5f;
    max-width: 560px;
  }
  .ht-res-age-pill {
    display: inline-flex;
    align-items: center;
    gap: 1.35rem;
    padding: 1.05rem 2.25rem;
    border-radius: 999px;
    background: #eef6fd;
    border: 1px solid rgba(0, 119, 200, 0.18);
    margin-bottom: 1.35rem;
  }
  .ht-res-age-ic {
    width: 54px;
    height: 54px;
    color: #0077c8;
    flex-shrink: 0;
  }
  .ht-res-age-ic svg {
    width: 54px;
    height: 54px;
  }
  .ht-res-age-sep {
    width: 1px;
    height: 46px;
    background: rgba(18, 26, 43, 0.18);
  }
  .ht-res-age-text {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    text-align: left;
  }
  .ht-res-age-lbl {
    font-size: 0.92rem;
    color: #5e6b82;
    font-weight: 500;
  }
  .ht-res-age-val {
    font-size: 1.85rem;
    font-weight: 800;
    line-height: 1.15;
    color: #121a2b;
  }
  .ht-res-thanks {
    margin: 0 0 1.5rem;
    font-size: 1.05rem;
    color: #3f4a5f;
  }
  .ht-res-dl-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.7rem;
    min-width: 280px;
    padding: 1rem 2.25rem;
    border-radius: 999px;
    background: linear-gradient(90deg, #0077c8 0%, #0062a8 100%);
    color: #ffffff;
    font-size: 1.12rem;
    font-weight: 700;
    box-shadow: 0 12px 26px rgba(0, 119, 200, 0.34);
    transition: transform 0.16s ease, box-shadow 0.16s ease;
    margin-bottom: 1.1rem;
  }
  .ht-res-dl-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 16px 32px rgba(0, 119, 200, 0.44);
  }
  .ht-res-dl-btn svg {
    width: 22px;
    height: 22px;
  }
  .ht-res-retake {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 1rem;
    font-weight: 700;
    color: #0077c8;
    padding: 0.4rem 0.75rem;
  }
  .ht-res-retake:hover {
    text-decoration: underline;
    text-underline-offset: 4px;
  }
  .ht-res-retake svg {
    width: 19px;
    height: 19px;
  }
  @media (max-width: 560px) {
    .ht-res-age-pill {
      padding: 0.9rem 1.4rem;
      gap: 1rem;
    }
    .ht-res-age-val {
      font-size: 1.45rem;
    }
    .ht-res-dl-btn {
      width: 100%;
      min-width: 0;
    }
  }
</style>
