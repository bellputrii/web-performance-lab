'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'

const DynamicPerformancePanel = dynamic(
  () => import('./PerformancePanel'),
  {
    ssr: false,
    loading: () => (
      <div className="learning-card component-placeholder" aria-hidden="true">
        <p className="card-kicker">Lazy component</p>
        <h3>Loading interactive notes…</h3>
      </div>
    ),
  },
)

export default function LazyPerformancePanel() {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const [isNearViewport, setIsNearViewport] = useState(false)

  useEffect(() => {
    const element = sectionRef.current
    if (!element) return

    if (!('IntersectionObserver' in window)) {
      setIsNearViewport(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        setIsNearViewport(true)
        observer.disconnect()
      },
      {
        rootMargin: '250px 0px',
        threshold: 0.01,
      },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={sectionRef} className="lazy-component-slot">
      {isNearViewport ? (
        <DynamicPerformancePanel />
      ) : (
        <div className="learning-card component-placeholder" aria-hidden="true">
          <p className="card-kicker">Lazy component</p>
          <h3>Interactive notes load when needed</h3>
        </div>
      )}
    </div>
  )
}
