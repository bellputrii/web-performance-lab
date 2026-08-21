import type { Metadata } from 'next'
import Link from 'next/link'
import AppHeader from '@/components/AppHeader'

export const metadata: Metadata = {
  title: 'bellputrii-project frontend performance optimalization',
  description:
    'A personal Next.js and TypeScript exercise comparing normal resource loading with frontend performance optimization.',
}

const topics = [
  'Performance Optimisation',
  'Lazy loading for images',
  'Lazy loading for video',
  'Lazy loading for React components',
  'Lighthouse testing',
]

export default function HomePage() {
  return (
    <div>
      <AppHeader />

      <main id="main-content" className="page-shell">
        <section className="home-hero">
          <p className="eyebrow">My frontend practice project</p>
          <h1>frontend performance optimalization</h1>
          <p className="lead">
            A simple Next.js + TypeScript exercise to understand how resource
            loading decisions affect website performance.
          </p>

          <div className="button-row">
            <Link className="button button-outline" href="/before" prefetch={false}>
              Open before page
            </Link>

            <Link className="button" href="/after" prefetch={false}>
              Open after page
            </Link>
          </div>
        </section>

        <section
          className="home-section"
          aria-labelledby="topics-title"
        >
          <p className="eyebrow">Topics I practice</p>
          <h2 id="topics-title">What this project covers</h2>

          <ul className="topic-list">
            {topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </section>

        <section
          className="compare-box"
          aria-labelledby="comparison-title"
        >
          <div>
            <p className="eyebrow">My experiment</p>
            <h2 id="comparison-title">
              Same page, different loading strategy
            </h2>
          </div>

          <div className="compare-grid">
            <article>
              <span className="mini-label">Before</span>
              <h3>Normal loading</h3>
              <p>
                Images and video are available immediately, and the interactive
                component is loaded normally.
              </p>
            </article>

            <article>
              <span className="mini-label">After</span>
              <h3>Optimized loading</h3>
              <p>
                Below-the-fold images, video source, and component JavaScript
                are deferred until they are needed.
              </p>
            </article>
          </div>
        </section>
      </main>
    </div>
  )
}
