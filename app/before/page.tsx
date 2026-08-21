import type { Metadata } from 'next'
import AppHeader from '@/components/AppHeader'
import PerformancePanel from '@/components/PerformancePanel'

export const metadata: Metadata = {
  title: 'Before Optimization',
  description:
    'The baseline version of my Next.js frontend performance optimization exercise.',
}

const galleryImages = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  src: `/images/gallery-before-${index + 1}.jpg`,
}))

export default function BeforePage() {
  return (
    <div>
      <AppHeader />

      <main id="main-content">
        <section className="demo-hero" aria-labelledby="before-title">
          <img
            src="/images/hero-before.jpg"
            alt="Abstract dashboard illustration used in the project"
            className="hero-image"
            width={1280}
            height={711}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />

          <div className="hero-overlay">
            <span className="page-tag">Before optimization</span>
            <h1 id="before-title">My normal loading version</h1>
            <p>
              The page works correctly, but below-the-fold resources are loaded
              earlier than necessary.
            </p>
          </div>
        </section>

        <div className="page-shell">
          <section className="practice-section" aria-labelledby="before-images">
            <div className="section-title-row">
              <div>
                <p className="eyebrow">01 / Image</p>
                <h2 id="before-images">Regular image loading</h2>
              </div>
              <span className="practice-badge neutral">Baseline</span>
            </div>

            <p className="section-copy">
              The gallery uses compressed JPEG files, but every image is loaded
              eagerly even though the gallery is below the first viewport.
            </p>

            <div className="gallery-grid">
              {galleryImages.map((image) => (
                <img
                  key={image.id}
                  src={image.src}
                  alt={`Abstract practice gallery image ${image.id}`}
                  className="gallery-image"
                  width={900}
                  height={579}
                  loading="eager"
                  decoding="async"
                />
              ))}
            </div>
          </section>

          <section className="practice-section" aria-labelledby="before-video">
            <div className="section-title-row">
              <div>
                <p className="eyebrow">02 / Video</p>
                <h2 id="before-video">Regular video loading</h2>
              </div>
              <span className="practice-badge neutral">Baseline</span>
            </div>

            <p className="section-copy">
              The video uses a direct source with metadata preloading, so the
              browser may request video information earlier.
            </p>

            <div className="video-frame">
              <video
                className="demo-video"
                src="/videos/performance-demo.mp4"
                controls
                muted
                playsInline
                preload="metadata"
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
                The MP4 source is attached from the beginning.
              </p>
            </div>
          </section>

          <section className="practice-section" aria-labelledby="before-component">
            <div className="section-title-row">
              <div>
                <p className="eyebrow">03 / Component</p>
                <h2 id="before-component">Normal component loading</h2>
              </div>
              <span className="practice-badge neutral">Baseline</span>
            </div>

            <p className="section-copy">
              This interactive React component is imported normally, so its
              client JavaScript is part of the page immediately.
            </p>

            <PerformancePanel />
          </section>
        </div>
      </main>
    </div>
  )
}
