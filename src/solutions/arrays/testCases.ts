import { findMissingNumberSuite } from './test-suites/findMissingNumber.suite.ts';
import { largestElementSuite } from './test-suites/largestElement.suite.ts';
import { intersectionOfTwoSortedArraysSuite } from './test-suites/intersectionOfTwoSortedArrays.suite.ts';
import { leftRotateByDSuite } from './test-suites/leftRotateByD.suite.ts';
import { leftRotateByOneSuite } from './test-suites/leftRotateByOne.suite.ts';
import { linearSearchSuite } from './test-suites/linearSearch.suite.ts';
import { maxConsecutiveOnesSuite } from './test-suites/maxConsecutiveOnes.suite.ts';
import { moveZeroesToEndSuite } from './test-suites/moveZeroesToEnd.suite.ts';
import { removeDuplicatesFromSortedArraySuite } from './test-suites/removeDuplicatesFromSortedArray.suite.ts';
import { secondLargestElementSuite } from './test-suites/secondLargestElement.suite.ts';
import { unionOfTwoSortedArraysSuite } from './test-suites/unionOfTwoSortedArrays.suite.ts';
import { leadersInAnArraySuite } from './test-suites/leadersInAnArray.suite.ts';
import { rearrangeArrayElementsBySignSuite } from './test-suites/rearrangeArrayElementsBySign.suite.ts';
import { findSpiralOfAMatrixSuite } from './test-suites/findSpiralOfAMatrix.suite.ts';
import { pascalTriangleSuite } from './test-suites/pascalTriangle.suite.ts';
import { executeTestSuite } from './testCases.runner.ts';
import type { QuestionTestSuite, TestCaseResult, TestSuite } from './testCases.types';

export type { ExecutableTestCase, TestCaseResult, TestSuite } from './testCases.types';

const arrayQuestionSuites: QuestionTestSuite[] = [
  linearSearchSuite,
  findMissingNumberSuite,
  largestElementSuite,
  secondLargestElementSuite,
  maxConsecutiveOnesSuite,
  leftRotateByOneSuite,
  leftRotateByDSuite,
  moveZeroesToEndSuite,
  removeDuplicatesFromSortedArraySuite,
  unionOfTwoSortedArraysSuite,
  intersectionOfTwoSortedArraysSuite,
  leadersInAnArraySuite,
  rearrangeArrayElementsBySignSuite,
  findSpiralOfAMatrixSuite,
  pascalTriangleSuite,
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
