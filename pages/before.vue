<script setup lang="ts">
useSeoMeta({
  title: 'Before Optimization | bellputrii-project',
  description:
    'The baseline version of my Nuxt 3 frontend performance optimization exercise.',
})

const galleryImages = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  src: `/images/gallery-before-${index + 1}.jpg`,
}))
</script>

<template>
  <div>
    <AppHeader />

    <main id="main-content">
      <section
        class="demo-hero"
        aria-labelledby="before-title"
      >
        <img
          src="/images/hero-before.jpg"
          alt="Abstract dashboard illustration used in the project"
          class="hero-image"
          width="1280"
          height="711"
          loading="eager"
          fetchpriority="high"
          decoding="async"
        >

        <div class="hero-overlay">
          <span class="page-tag">Before optimization</span>
          <h1 id="before-title">My normal loading version</h1>
          <p>
            The page works correctly, but below-the-fold resources are loaded
            earlier than necessary.
          </p>
        </div>
      </section>

      <div class="page-shell">
        <section
          class="practice-section"
          aria-labelledby="before-images"
        >
          <div class="section-title-row">
            <div>
              <p class="eyebrow">01 / Image</p>
              <h2 id="before-images">Regular image loading</h2>
            </div>
            <span class="practice-badge neutral">Baseline</span>
          </div>

          <p class="section-copy">
            The gallery uses compressed JPEG files, but every image is loaded
            eagerly even though the gallery is below the first viewport.
          </p>

          <div class="gallery-grid">
            <img
              v-for="image in galleryImages"
              :key="image.id"
              :src="image.src"
              :alt="`Abstract practice gallery image ${image.id}`"
              class="gallery-image"
              width="900"
              height="579"
              loading="eager"
              decoding="async"
            >
          </div>
        </section>

        <section
          class="practice-section"
          aria-labelledby="before-video"
        >
          <div class="section-title-row">
            <div>
              <p class="eyebrow">02 / Video</p>
              <h2 id="before-video">Regular video loading</h2>
            </div>
            <span class="practice-badge neutral">Baseline</span>
          </div>

          <p class="section-copy">
            The video is rendered normally with a direct source. Metadata can
            be requested as soon as the browser reaches the element.
          </p>

          <div class="video-frame">
            <video
              class="demo-video"
              src="/videos/performance-demo.mp4"
              controls
              muted
              playsinline
              preload="metadata"
              poster="/images/video-poster-1280.webp"
              width="1280"
              height="720"
              aria-label="Short visual demo for the frontend performance exercise"
            >
              Your browser does not support HTML video.
            </video>

            <p class="video-status">
              The MP4 source already exists in the HTML.
            </p>
          </div>
        </section>

        <section
          class="practice-section"
          aria-labelledby="before-component"
        >
          <div class="section-title-row">
            <div>
              <p class="eyebrow">03 / Component</p>
              <h2 id="before-component">Normal component loading</h2>
            </div>
            <span class="practice-badge neutral">Baseline</span>
          </div>

          <p class="section-copy">
            This interactive Vue component is included normally, so its client
            JavaScript is part of the page without waiting for visibility.
          </p>

          <PerformancePanel />
        </section>
      </div>
    </main>
  </div>
</template>
