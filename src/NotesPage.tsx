import { useEffect, useState } from 'react'

interface Props {
  topicId: number
  topicName: string
  onBack: () => void
}

function getStorageKey(topicId: number) {
  return `topic-notes:${topicId}`
}

export default function NotesPage({ topicId, topicName, onBack }: Props) {
  const storageKey = getStorageKey(topicId)
  const [notes, setNotes] = useState(() => localStorage.getItem(storageKey) ?? '')

  useEffect(() => {
    localStorage.setItem(storageKey, notes)
  }, [notes, storageKey])

  return (
    <main className="notes-page">
      <button className="back-btn" onClick={onBack}>
        ← Back to {topicName}
      </button>
      <div className="notes-heading">
        <p className="notes-eyebrow">Personal workspace</p>
        <h2 className="notes-title">{topicName} Notes</h2>
      </div>
      <textarea
        className="notes-editor"
        value={notes}
        onChange={(event) => setNotes(event.target.value)}
        placeholder="Start writing..."
        aria-label={`${topicName} notes`}
        autoFocus
      />
    </main>
  )
}
