import type { Metadata } from 'next'
import AppHeader from '@/components/AppHeader'
import LazyPerformancePanel from '@/components/LazyPerformancePanel'

export const metadata: Metadata = {
  title: 'After Optimization',
  description:
    'The optimized version of my Next.js exercise using lazy loading for images, video, and React components.',
}

const galleryImages = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  small: `/images/gallery-${index + 1}-480.webp`,
  medium: `/images/gallery-${index + 1}-900.webp`,
}))

export default function AfterPage() {
  return (
    <div>
      <AppHeader />

      <main id="main-content">
        <section className="demo-hero" aria-labelledby="after-title">
          <picture>
            <source
              media="(max-width: 640px)"
              srcSet="/images/hero-768.webp"
              type="image/webp"
            />
            <img
              src="/images/hero-1280.webp"
              alt="Abstract dashboard illustration used in the project"
              className="hero-image"
              width={1280}
              height={711}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </picture>

          <div className="hero-overlay">
            <span className="page-tag">After optimization</span>
            <h1 id="after-title">My optimized loading version</h1>
            <p>
              The visual result stays the same, but non-critical resources wait
              until the user is closer to needing them.
            </p>
          </div>
        </section>

        <div className="page-shell">
          <section className="practice-section" aria-labelledby="after-images">
            <div className="section-title-row">
              <div>
                <p className="eyebrow">01 / Image</p>
                <h2 id="after-images">Responsive lazy-loaded images</h2>
              </div>
              <span className="practice-badge optimized">Optimized</span>
            </div>

            <p className="section-copy">
              The hero remains eager because it is critical. Gallery images use
              pre-generated WebP sizes, responsive srcset, and native lazy loading.
            </p>

            <div className="gallery-grid">
              {galleryImages.map((image) => (
                <img
                  key={image.id}
                  src={image.medium}
                  srcSet={`${image.small} 480w, ${image.medium} 900w`}
                  sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1180px) 33vw, 370px"
                  alt={`Abstract practice gallery image ${image.id}`}
                  className="gallery-image"
                  width={900}
                  height={579}
                  loading="lazy"
                  fetchPriority="low"
                  decoding="async"
                />
              ))}
            </div>
          </section>

          <section className="practice-section" aria-labelledby="after-video">
            <div className="section-title-row">
              <div>
                <p className="eyebrow">02 / Video</p>
                <h2 id="after-video">Deferred video loading</h2>
              </div>
              <span className="practice-badge optimized">Optimized</span>
            </div>

            <p className="section-copy">
              The video and poster always render correctly. With
              <code>preload=&quot;none&quot;</code>, the browser avoids
              preloading the MP4 during the initial page load and waits until
              the media is needed.
            </p>

            <div className="video-frame">
              <video
                className="demo-video"
                src="/videos/performance-demo.mp4"
                controls
                muted
                playsInline
                preload="none"
                poster="/images/video-poster-1280.webp"
                width={1280}
                height={720}
                aria-label="Short silent visual demo for the frontend performance exercise"
              >
                <track
                  kind="captions"
                  src="/videos/performance-demo.vtt"
                  srcLang="en"
                  label="English"
                  default
                />
                Your browser does not support HTML video.
              </video>

              <p className="video-status">
                The poster is ready, while MP4 preloading is disabled.
              </p>
            </div>
          </section>

          <section className="practice-section" aria-labelledby="after-component">
            <div className="section-title-row">
              <div>
                <p className="eyebrow">03 / Component</p>
                <h2 id="after-component">Lazy React component</h2>
              </div>
              <span className="practice-badge optimized">Optimized</span>
            </div>

            <p className="section-copy">
              The interactive component waits until this section approaches the
              viewport, then it is loaded through <code>next/dynamic</code>.
            </p>

            <LazyPerformancePanel />
          </section>
        </div>
      </main>
    </div>
  )
}
