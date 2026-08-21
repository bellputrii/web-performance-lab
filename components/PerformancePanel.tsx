'use client'

import { useState } from 'react'

interface LearningItem {
  title: string
  description: string
}

const items: LearningItem[] = [
  {
    title: 'Image loading',
    description: 'Choose the right size and loading priority for each image.',
  },
  {
    title: 'Video loading',
    description: 'Avoid downloading media before the user is close to it.',
  },
  {
    title: 'Component loading',
    description: 'Delay non-critical JavaScript until the component is needed.',
  },
]

export default function PerformancePanel() {
  const [showNotes, setShowNotes] = useState(false)

  return (
    <div className="learning-card">
      <p className="card-kicker">Small interactive component</p>
      <h3>What I learned</h3>

      <ul className="learning-list">
        {items.map((item) => (
          <li key={item.title}>
            <strong>{item.title}</strong>
            <span>{item.description}</span>
          </li>
        ))}
      </ul>

      <button
        className="text-button"
        type="button"
        aria-expanded={showNotes}
        aria-controls="learning-note"
        onClick={() => setShowNotes((current) => !current)}
      >
        {showNotes ? 'Hide my note' : 'Show my note'}
      </button>

      {showNotes && (
        <p id="learning-note" className="student-note">
          My main takeaway is that optimization is not about lazy-loading
          everything. Critical content should load first, while below-the-fold
          resources can wait until they are useful.
        </p>
      )}
    </div>
  )
}
