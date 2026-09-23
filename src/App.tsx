import { useEffect, useState } from 'react'
import { topics } from './data/topics'
import type { Topic, Question } from './data/topics'
import SolutionPage from './SolutionPage'
import NotesPage from './NotesPage'
import './App.css'

function getInitialSelection(): { topic: Topic; question: Question | null } {
  const defaultTopic = topics[0]
  const params = new URLSearchParams(window.location.search)
  const questionKey = params.get('question')

  if (questionKey) {
    for (const topic of topics) {
      const question = topic.questions.find((item) => item.key === questionKey)
      if (question) {
        return { topic, question }
      }
    }
  }

  const topicId = Number(params.get('topic'))
  const topicFromUrl = Number.isFinite(topicId) ? topics.find((item) => item.id === topicId) : null
  return { topic: topicFromUrl ?? defaultTopic, question: null }
}

function App() {
  const initialSelection = getInitialSelection()
  const [activeTopic, setActiveTopic] = useState<Topic>(initialSelection.topic)
  const [activeQuestion, setActiveQuestion] = useState<Question | null>(initialSelection.question)
  const [showNotes, setShowNotes] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    params.set('topic', String(activeTopic.id))

    if (activeQuestion) {
      params.set('question', activeQuestion.key)
    } else {
      params.delete('question')
    }

    const nextSearch = `?${params.toString()}`
    if (nextSearch !== window.location.search) {
      window.history.replaceState(null, '', `${window.location.pathname}${nextSearch}`)
    }
  }, [activeTopic.id, activeQuestion])

  function handleTopicClick(topic: Topic) {
    setActiveTopic(topic)
    setActiveQuestion(null)
    setShowNotes(false)
  }

  function handleQuestionClick(question: Question) {
    setActiveQuestion(question)
    setShowNotes(false)
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1>SwapCode</h1>
        </div>
        <nav role="list">
          {topics.map((topic) => (
            <button
              key={topic.id}
              role="listitem"
              className={`sidebar-item ${activeTopic.id === topic.id ? 'sidebar-item--active' : ''}`}
              onClick={() => handleTopicClick(topic)}
            >
              {topic.name}
              <span className="sidebar-count">{topic.questions.length}</span>
            </button>
          ))}
        </nav>
      </aside>

      {showNotes ? (
        <NotesPage
          topicId={activeTopic.id}
          topicName={activeTopic.name}
          onBack={() => setShowNotes(false)}
        />
      ) : activeQuestion ? (
        <SolutionPage
          questionKey={activeQuestion.key}
          question={activeQuestion.question}
          timeComplexity={activeQuestion.timeComplexity}
          code={activeQuestion.code}
          onBack={() => setActiveQuestion(null)}
        />
      ) : (
        <main className="content">
          <h2 className="topic-title">{activeTopic.name}</h2>
          <button className="notes-tab" onClick={() => setShowNotes(true)}>
            <span>
              <span className="notes-tab-mark">✦</span>
              <span className="notes-tab-copy">
                <strong>Notes</strong>
                <small>Open your {activeTopic.name} notepad</small>
              </span>
            </span>
            <span className="notes-tab-arrow">→</span>
          </button>
          <ul className="question-list">
            {activeTopic.questions.map((q: Question, i: number) => (
              <li key={q.id}>
                <button
                  className="question-row"
                  onClick={() => handleQuestionClick(q)}
                >
                  <span><span className="question-number">{i + 1}.</span> {q.question}</span>
                  <span className="question-arrow">→</span>
                </button>
              </li>
            ))}
          </ul>
        </main>
      )}
    </div>
  )
}

export default App

