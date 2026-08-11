export interface Question {
  id: number;
  key: string;
  question: string;
  timeComplexity: string;
  code: string;
}

export interface Topic {
  id: number;
  name: string;
  questions: Question[];
}

// Eagerly load every solution file as a raw string at build time
const rawJsFiles = import.meta.glob<string>('/src/solutions/**/*.js', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const rawTsFiles = import.meta.glob<string>('/src/solutions/**/*.ts', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const rawFiles = {
  ...rawJsFiles,
  ...rawTsFiles,
}

const META_RE = {
  topic:    /\/\/\s*@topic\s+(.+)/,
  question: /\/\/\s*@question\s+(.+)/,
  order:    /\/\/\s*@order\s+(\d+)/,
  time:     /\/\/\s*@time\s+(.+)/,
}

function parseMeta(content: string) {
  return {
    topic:    content.match(META_RE.topic)?.[1]?.trim()    ?? 'Uncategorized',
    question: content.match(META_RE.question)?.[1]?.trim() ?? 'Untitled',
    order:    parseInt(content.match(META_RE.order)?.[1]   ?? '99', 10),
    timeComplexity: content.match(META_RE.time)?.[1]?.trim() ?? 'TBD',
  }
}

function buildTopics(): Topic[] {
  const topicMap = new Map<string, { order: number; questions: Question[] }>()

  for (const [path, code] of Object.entries(rawFiles)) {
    if (path.endsWith('/testCases.ts') || path.endsWith('/testCases.js')) {
      continue
    }

    const { topic, question, order, timeComplexity } = parseMeta(code)
    if (topic === 'Uncategorized' || question === 'Untitled') {
      continue
    }

    if (!topicMap.has(topic)) {
      topicMap.set(topic, { order, questions: [] })
    }
    topicMap.get(topic)!.questions.push({ id: order, key: path, question, timeComplexity, code })
  }

  // Sort questions within each topic by @order
  for (const entry of topicMap.values()) {
    entry.questions.sort((a, b) => a.id - b.id)
  }

  // Sort topics by the lowest @order value found among their questions
  return [...topicMap.entries()]
    .sort(([, a], [, b]) => a.order - b.order)
    .map(([name, { questions }], idx) => ({ id: idx + 1, name, questions }))
}

export const topics = buildTopics()
