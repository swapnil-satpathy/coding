import { largestElementSuite } from './test-suites/largestElement.suite.ts';
import { leftRotateByDSuite } from './test-suites/leftRotateByD.suite.ts';
import { leftRotateByOneSuite } from './test-suites/leftRotateByOne.suite.ts';
import { linearSearchSuite } from './test-suites/linearSearch.suite.ts';
import { maxConsecutiveOnesSuite } from './test-suites/maxConsecutiveOnes.suite.ts';
import { secondLargestElementSuite } from './test-suites/secondLargestElement.suite.ts';
import { executeTestSuite } from './testCases.runner.ts';
import type { QuestionTestSuite, TestCaseResult, TestSuite } from './testCases.types';

export type { ExecutableTestCase, TestCaseResult, TestSuite } from './testCases.types';

const arrayQuestionSuites: QuestionTestSuite[] = [
  linearSearchSuite,
  largestElementSuite,
  secondLargestElementSuite,
  maxConsecutiveOnesSuite,
  leftRotateByOneSuite,
  leftRotateByDSuite,
];

const testSuitesByQuestion: Record<string, TestSuite> = Object.fromEntries(
  arrayQuestionSuites.map((entry) => [entry.question, entry.suite]),
);

export function getTestSuiteByQuestion(question: string): TestSuite | null {
  return testSuitesByQuestion[question] ?? null;
}

export function executeTestSuiteByQuestion(question: string): TestCaseResult[] {
  return executeTestSuite(getTestSuiteByQuestion(question));
}
