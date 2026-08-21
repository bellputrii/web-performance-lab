<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

const wrapper = ref<HTMLElement | null>(null)
const videoElement = ref<HTMLVideoElement | null>(null)

const videoSrc = ref<string | undefined>(undefined)
const isSourceLoaded = ref(false)

let observer: IntersectionObserver | null = null
let frameId: number | null = null

const loadVideo = async (): Promise<void> => {
  if (isSourceLoaded.value) return

  videoSrc.value = '/videos/performance-demo.mp4'
  isSourceLoaded.value = true

  await nextTick()
  videoElement.value?.load()
}

const isNearViewport = (): boolean => {
  if (!wrapper.value) return false

  const rect = wrapper.value.getBoundingClientRect()
  const margin = 450

  return (
    rect.top <= window.innerHeight + margin &&
    rect.bottom >= -margin
  )
}

const checkPosition = (): void => {
  if (isSourceLoaded.value) return

  if (frameId !== null) {
    cancelAnimationFrame(frameId)
  }

  frameId = requestAnimationFrame(() => {
    if (isNearViewport()) {
      void loadVideo()
      removeFallbackListeners()
    }
  })
}

const removeFallbackListeners = (): void => {
  window.removeEventListener('scroll', checkPosition)
  window.removeEventListener('resize', checkPosition)
}

onMounted(() => {
  // Immediate position check handles cases where the section is already
  // close to the viewport on a large screen.
  checkPosition()

  // IntersectionObserver is the primary lazy-loading strategy.
  if ('IntersectionObserver' in window && wrapper.value) {
    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return

        void loadVideo()
        observer?.disconnect()
        removeFallbackListeners()
      },
      {
        rootMargin: '450px 0px',
        threshold: 0.01,
      },
    )

    observer.observe(wrapper.value)
  }

  // Scroll/resize is a small fallback so the exercise still works in
  // browsers or layouts where the observer callback is delayed.
  window.addEventListener('scroll', checkPosition, { passive: true })
  window.addEventListener('resize', checkPosition, { passive: true })
})

onBeforeUnmount(() => {
  observer?.disconnect()
  removeFallbackListeners()

  if (frameId !== null) {
    cancelAnimationFrame(frameId)
  }
})
</script>

<template>
  <div
    ref="wrapper"
    class="video-frame"
  >
    <video
      ref="videoElement"
      class="demo-video"
      :src="videoSrc"
      controls
      muted
      playsinline
      preload="none"
      poster="/images/video-poster-1280.webp"
      width="1280"
      height="720"
      aria-label="Short visual demo for the frontend performance exercise"
      @pointerdown.once="loadVideo"
      @focus.once="loadVideo"
    >
      Your browser does not support HTML video.
    </video>

    <p class="video-status">
      {{ isSourceLoaded
        ? 'Video source loaded because this section is near the viewport.'
        : 'Video poster is ready. The MP4 source is still deferred.' }}
    </p>
  </div>
</template>
