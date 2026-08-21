<script setup lang="ts">
useSeoMeta({
  title: 'bellputrii-project frontend performance optimalization',
  description:
    'A personal Nuxt 3 exercise comparing a normal page with a performance-optimized page.',
})

const topics = [
  'Performance Optimisation',
  'Lazy loading for images',
  'Lazy loading for video',
  'Lazy loading for Vue components',
  'Lighthouse testing',
]
</script>

<template>
  <div>
    <AppHeader />

    <main
      id="main-content"
      class="page-shell"
    >
      <section class="home-hero">
        <p class="eyebrow">My frontend practice project</p>
        <h1>frontend performance optimalization</h1>
        <p class="lead">
          A simple Nuxt 3 + TypeScript exercise to understand how resource
          loading decisions affect website performance.
        </p>

        <div class="button-row">
          <NuxtLink
            class="button button-outline"
            to="/before"
          >
            Open before page
          </NuxtLink>

          <NuxtLink
            class="button"
            to="/after"
          >
            Open after page
          </NuxtLink>
        </div>
      </section>

      <section
        class="home-section"
        aria-labelledby="topics-title"
      >
        <p class="eyebrow">Topics I practice</p>
        <h2 id="topics-title">What this project covers</h2>

        <ul class="topic-list">
          <li
            v-for="topic in topics"
            :key="topic"
          >
            {{ topic }}
          </li>
        </ul>
      </section>

      <section
        class="compare-box"
        aria-labelledby="comparison-title"
      >
        <div>
          <p class="eyebrow">My experiment</p>
          <h2 id="comparison-title">Same page, different loading strategy</h2>
        </div>

        <div class="compare-grid">
          <article>
            <span class="mini-label">Before</span>
            <h3>Normal loading</h3>
            <p>
              Images and video are available immediately, and the interactive
              component is loaded normally.
            </p>
          </article>

          <article>
            <span class="mini-label">After</span>
            <h3>Optimized loading</h3>
            <p>
              Below-the-fold images, video source, and component JavaScript are
              deferred until they are needed.
            </p>
          </article>
        </div>
      </section>
    </main>
  </div>
</template>
