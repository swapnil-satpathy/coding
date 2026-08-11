export interface ExecutableTestCase {
  name: string;
  input: unknown;
  expected: unknown;
  run: () => unknown;
}

export interface TestSuite {
  title: string;
  cases: ExecutableTestCase[];
}

export interface QuestionTestSuite {
  question: string;
  suite: TestSuite;
}

export interface TestCaseResult {
  name: string;
  input: unknown;
  expected: unknown;
  actual: unknown;
  passed: boolean;
  error?: string;
}
