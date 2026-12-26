<script lang="ts">
  import { onMount, getContext } from 'svelte';

  type TextSize = 'normal' | 'lg' | 'xl';

  const ctx = getContext<{ lang: 'en' | 'pa' | 'hi' }>('lang');
  let lang = $derived(ctx?.lang ?? 'en');

  let open = $state(false);
  let menuRef = $state<HTMLElement | null>(null);
  let textSize = $state<TextSize>('normal');
  let highContrast = $state(false);
  let readableSpacing = $state(false);
  let calmMotion = $state(false);

  const STORAGE_KEY = 'sri_a11y_prefs';

  const labels = {
    en: {
      btn: 'Display',
      btnAria: 'Accessibility and display settings',
      title: 'Display & Comfort',
      size: 'Text Size',
      normal: 'Normal',
      large: 'Large',
      xlarge: 'Extra Large',
      contrast: 'High Contrast',
      spacing: 'Readable Spacing',
      motion: 'Pause Animations',
      reset: 'Reset All',
      close: 'Close'
    },
    pa: {
      btn: 'ਦਿਖਾਵਟ',
      btnAria: 'ਸਹੂਲਤ ਅਤੇ ਦਿਖਾਵਟ ਸੈਟਿੰਗਾਂ',
      title: 'ਦਿਖਾਵਟ ਅਤੇ ਆਰਾਮ',
      size: 'ਅੱਖਰਾਂ ਦਾ ਆਕਾਰ',
      normal: 'ਆਮ',
      large: 'ਵੱਡੇ',
      xlarge: 'ਬਹੁਤ ਵੱਡੇ',
      contrast: 'ਹਾਈ ਕੰਟ੍ਰਾਸਟ',
      spacing: 'ਸਾਫ਼ ਦੂਰੀ',
      motion: 'ਐਨੀਮੇਸ਼ਨ ਰੋਕੋ',
      reset: 'ਰੀਸੈੱਟ ਕਰੋ',
      close: 'ਬੰਦ ਕਰੋ'
    },
    hi: {
      btn: 'डिस्प्ले',
      btnAria: 'सुविधा और डिस्प्ले सेटिंग्स',
      title: 'डिस्प्ले और सुविधा',
      size: 'टेक्स्ट आकार',
      normal: 'सामान्य',
      large: 'बड़ा',
      xlarge: 'बहुत बड़ा',
      contrast: 'हाई कॉन्ट्रास्ट',
      spacing: 'पठनीय दूरी',
      motion: 'एनीमेशन रोकें',
      reset: 'रीसेट करें',
      close: 'बंद करें'
    }
  };

  function applyPrefs() {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    root.classList.toggle('a11y-text-lg', textSize === 'lg');
    root.classList.toggle('a11y-text-xl', textSize === 'xl');
    root.classList.toggle('a11y-contrast', highContrast);
    root.classList.toggle('a11y-spacing', readableSpacing);
    root.classList.toggle('a11y-calm', calmMotion);

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ textSize, highContrast, readableSpacing, calmMotion })
      );
    } catch {
      // ignore storage errors
    }
  }

  function resetAll() {
    textSize = 'normal';
    highContrast = false;
    readableSpacing = false;
    calmMotion = false;
    applyPrefs();
  }

  onMount(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.textSize === 'lg' || parsed.textSize === 'xl') textSize = parsed.textSize;
        highContrast = Boolean(parsed.highContrast);
        readableSpacing = Boolean(parsed.readableSpacing);
        calmMotion = Boolean(parsed.calmMotion);
        applyPrefs();
      }
    } catch {
      // ignore parse errors
    }

    const onClick = (e: MouseEvent) => {
      if (open && menuRef && !menuRef.contains(e.target as Node)) open = false;
    };
    const onKey = (e: KeyboardEvent) => {
      if (open && e.key === 'Escape') open = false;
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  });
</script>

<div class="a11y-wrap" bind:this={menuRef}>
  <button
    type="button"
    class="a11y-btn"
    onclick={() => (open = !open)}
    aria-expanded={open}
    aria-controls="a11y-panel"
    aria-label={labels[lang].btnAria}
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="4.5" r="2" />
      <path d="M5 8.5l7 1.5 7-1.5" />
      <path d="M12 10v4.5l-3.5 6" />
      <path d="M12 14.5l3.5 6" />
    </svg>
    <span class="a11y-btn-lbl">{labels[lang].btn}</span>
  </button>

  {#if open}
    <div id="a11y-panel" class="a11y-panel" role="dialog" aria-label={labels[lang].title}>
      <div class="a11y-panel-head">
        <strong>{labels[lang].title}</strong>
        <button type="button" class="a11y-close" onclick={() => (open = false)} aria-label={labels[lang].close}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <div class="a11y-group">
        <span class="a11y-group-lbl">{labels[lang].size}</span>
        <div class="a11y-size-row" role="group" aria-label={labels[lang].size}>
          <button
            type="button"
            class="a11y-chip"
            class:active={textSize === 'normal'}
            aria-pressed={textSize === 'normal'}
            onclick={() => { textSize = 'normal'; applyPrefs(); }}
          >A<span class="sr-only"> {labels[lang].normal}</span></button>
          <button
            type="button"
            class="a11y-chip a11y-chip-lg"
            class:active={textSize === 'lg'}
            aria-pressed={textSize === 'lg'}
            onclick={() => { textSize = 'lg'; applyPrefs(); }}
          >A+<span class="sr-only"> {labels[lang].large}</span></button>
          <button
            type="button"
            class="a11y-chip a11y-chip-xl"
            class:active={textSize === 'xl'}
            aria-pressed={textSize === 'xl'}
            onclick={() => { textSize = 'xl'; applyPrefs(); }}
          >A++<span class="sr-only"> {labels[lang].xlarge}</span></button>
        </div>
      </div>

      <div class="a11y-toggles">
        <button
          type="button"
          class="a11y-toggle"
          class:active={highContrast}
          aria-pressed={highContrast}
          onclick={() => { highContrast = !highContrast; applyPrefs(); }}
        >
          <span>{labels[lang].contrast}</span>
          <span class="a11y-state" aria-hidden="true">{highContrast ? 'ON' : 'OFF'}</span>
        </button>
        <button
          type="button"
          class="a11y-toggle"
          class:active={readableSpacing}
          aria-pressed={readableSpacing}
          onclick={() => { readableSpacing = !readableSpacing; applyPrefs(); }}
        >
          <span>{labels[lang].spacing}</span>
          <span class="a11y-state" aria-hidden="true">{readableSpacing ? 'ON' : 'OFF'}</span>
        </button>
        <button
          type="button"
          class="a11y-toggle"
          class:active={calmMotion}
          aria-pressed={calmMotion}
          onclick={() => { calmMotion = !calmMotion; applyPrefs(); }}
        >
          <span>{labels[lang].motion}</span>
          <span class="a11y-state" aria-hidden="true">{calmMotion ? 'ON' : 'OFF'}</span>
        </button>
      </div>

      <button type="button" class="a11y-reset" onclick={resetAll}>
        {labels[lang].reset}
      </button>
    </div>
  {/if}
</div>
