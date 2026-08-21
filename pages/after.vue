<script setup lang="ts">
useSeoMeta({
  title: 'After Optimization | bellputrii-project',
  description:
    'The optimized version of my Nuxt 3 exercise using lazy loading for images, video, and Vue components.',
})

const galleryImages = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  small: `/images/gallery-${index + 1}-480.webp`,
  medium: `/images/gallery-${index + 1}-900.webp`,
}))
</script>

<template>
  <div>
    <AppHeader />

    <main id="main-content">
      <section
        class="demo-hero"
        aria-labelledby="after-title"
      >
        <picture>
          <source
            media="(max-width: 640px)"
            srcset="/images/hero-768.webp"
            type="image/webp"
          >
          <source
            media="(max-width: 1280px)"
            srcset="/images/hero-1280.webp"
            type="image/webp"
          >
          <img
            src="/images/hero-1800.webp"
            alt="Abstract dashboard illustration used in the project"
            class="hero-image"
            width="1800"
            height="1000"
            loading="eager"
            fetchpriority="high"
            decoding="async"
          >
        </picture>

        <div class="hero-overlay">
          <span class="page-tag">After optimization</span>
          <h1 id="after-title">My optimized loading version</h1>
          <p>
            The visual result stays the same, but non-critical resources wait
            until the user is closer to needing them.
          </p>
        </div>
      </section>

      <div class="page-shell">
        <section
          class="practice-section"
          aria-labelledby="after-images"
        >
          <div class="section-title-row">
            <div>
              <p class="eyebrow">01 / Image</p>
              <h2 id="after-images">Responsive lazy-loaded images</h2>
            </div>
            <span class="practice-badge optimized">Optimized</span>
          </div>

          <p class="section-copy">
            The hero remains eager because it is critical. Gallery images use
            smaller WebP variants, responsive srcset, and native lazy loading.
          </p>

          <div class="gallery-grid">
            <img
              v-for="image in galleryImages"
              :key="image.id"
              :src="image.medium"
              :srcset="`${image.small} 480w, ${image.medium} 900w`"
              sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1180px) 33vw, 370px"
              :alt="`Abstract practice gallery image ${image.id}`"
              class="gallery-image"
              width="900"
              height="579"
              loading="lazy"
              fetchpriority="low"
              decoding="async"
            >
          </div>
        </section>

        <section
          class="practice-section"
          aria-labelledby="after-video"
        >
          <div class="section-title-row">
            <div>
              <p class="eyebrow">02 / Video</p>
              <h2 id="after-video">Lazy video source</h2>
            </div>
            <span class="practice-badge optimized">Optimized</span>
          </div>

          <p class="section-copy">
            The video element and poster always render. The MP4 source is only
            assigned when this section approaches the viewport.
          </p>

          <LazyVideo />
        </section>

        <section
          class="practice-section"
          aria-labelledby="after-component"
        >
          <div class="section-title-row">
            <div>
              <p class="eyebrow">03 / Component</p>
              <h2 id="after-component">Lazy Vue component</h2>
            </div>
            <span class="practice-badge optimized">Optimized</span>
          </div>

          <p class="section-copy">
            Nuxt's Lazy prefix creates an async component and
            <code>hydrate-on-visible</code> delays client hydration until this
            area becomes visible.
          </p>

          <LazyPerformancePanel hydrate-on-visible />
        </section>
      </div>
    </main>
  </div>
</template>
