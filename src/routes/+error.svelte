<script lang="ts">
  import { page } from '$app/stores';
  import { siteConfig } from '$lib/siteConfig';
</script>

<svelte:head>
  <title>Page Not Found | {siteConfig.name}</title>
  <meta name="robots" content="noindex, follow" />
</svelte:head>

<section class="sec" style="padding-top: calc(var(--nav-h) + 5rem); min-height: 70vh; display: flex; align-items: center;">
  <div class="wrap" style="max-width: 680px; text-align: center;">
    <span class="gold-pill" style="margin-inline: auto;">Error {$page.status || 404}</span>
    <h1 class="t-hero" style="margin: 1rem 0 0.75rem; font-size: clamp(2.25rem, 5vw, 3.25rem);">
      Page Not Found
    </h1>
    <p class="t-body-lg" style="margin-bottom: 2rem;">
      Sorry, we couldn't find that page. Use one of the quick options below to get the help you need.
    </p>
    <div style="display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap;">
      <a href="/" class="btn btn-green btn-lg">Go to Home</a>
      <a href="/catalogue" class="btn btn-outline btn-lg">Hearing Aid Catalogue</a>
      <a href="/hearing-test" class="btn btn-outline btn-lg">Free Hearing Test</a>
      <a href="tel:{siteConfig.phoneHref}" class="btn btn-outline btn-lg">Call {siteConfig.phoneDisplay}</a>
    </div>
  </div>
</section>
