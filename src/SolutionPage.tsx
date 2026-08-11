import { useEffect, useMemo, useRef, useState } from 'react'
import hljs from 'highlight.js/lib/core'
import javascript from 'highlight.js/lib/languages/javascript'
import 'highlight.js/styles/github-dark.css'
import { executeTestSuiteByQuestion, getTestSuiteByQuestion, type TestCaseResult } from './solutions/arrays/testCases'

hljs.registerLanguage('javascript', javascript)

interface Props {
  questionKey: string
  question: string
  timeComplexity: string
  code: string
  onBack: () => void
}

function formatValue(value: unknown): string {
  if (typeof value === 'string') {
    return value
  }
  return JSON.stringify(value)
}

export default function SolutionPage({ questionKey, question, timeComplexity, code, onBack }: Props) {
  const codeRef = useRef<HTMLElement>(null)
  const [testResults, setTestResults] = useState<TestCaseResult[]>([])
  const testSuite = useMemo(() => getTestSuiteByQuestion(question), [question])
  const testResultsStorageKey = `test-results:${questionKey}`

  const passedCount = testResults.filter((result) => result.passed).length

  useEffect(() => {
    if (codeRef.current) {
      codeRef.current.removeAttribute('data-highlighted')
      hljs.highlightElement(codeRef.current)
    }
  }, [code])

  useEffect(() => {
    const savedResults = sessionStorage.getItem(testResultsStorageKey)
    if (!savedResults) {
      setTestResults([])
      return
    }

    try {
      setTestResults(JSON.parse(savedResults) as TestCaseResult[])
    } catch {
      setTestResults([])
    }
  }, [testResultsStorageKey])

  useEffect(() => {
    if (testResults.length === 0) {
      sessionStorage.removeItem(testResultsStorageKey)
      return
    }
    sessionStorage.setItem(testResultsStorageKey, JSON.stringify(testResults))
  }, [testResults, testResultsStorageKey])

  function handleRunTests() {
    setTestResults(executeTestSuiteByQuestion(question))
  }

  return (
    <div className="solution-page">
      <button className="back-btn" onClick={onBack}>
        ← Back
      </button>
      <h2 className="solution-question">{question}</h2>

      <section className="meta-card">
        <p className="meta-label">Time Complexity</p>
        <p className="meta-value">{timeComplexity}</p>
      </section>

      <div className="code-block">
        <pre className="hljs-pre">
          <code ref={codeRef} className="language-javascript">
            {code}
          </code>
        </pre>
      </div>

      <section className="tests-panel">
        <div className="tests-header">
          <div>
            <h3>Test Cases</h3>
            <p>
              {testSuite
                ? 'Inputs are hardcoded in code for now. UI inputs can be added later.'
                : 'No test suite is configured for this question yet.'}
            </p>
          </div>
          <button
            type="button"
            className="run-tests-btn"
            onClick={handleRunTests}
            disabled={!testSuite}
          >
            Run Tests
          </button>
        </div>

        {testResults.length > 0 && (
          <p className="tests-summary">
            {passedCount}/{testResults.length} tests passed
          </p>
        )}

        {testResults.length > 0 && (
          <ul className="test-results-list">
            {testResults.map((result) => (
              <li key={result.name} className={`test-result ${result.passed ? 'test-result--pass' : 'test-result--fail'}`}>
                <p className="test-name">{result.name}</p>
                <p>Input: {formatValue(result.input)}</p>
                <p>Expected: {formatValue(result.expected)}</p>
                <p>Actual: {formatValue(result.actual)}</p>
                {result.error && <p>Error: {result.error}</p>}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
