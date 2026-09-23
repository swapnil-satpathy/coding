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
import { binarySearchSuite } from '../binary-search/test-suites/search.suite.ts';
import { lowerBoundSuite } from '../binary-search/test-suites/lowerBound.suite.ts';
import { upperBoundSuite } from '../binary-search/test-suites/upperBound.suite.ts';
import { floorAndCeilSuite } from '../binary-search/test-suites/floorAndCeil.suite.ts';
import { firstAndLastOccurrenceSuite } from '../binary-search/test-suites/firstAndLastOccurrence.suite.ts';
import { searchInSortedRotatedArraySuite } from '../binary-search/test-suites/searchInSortedRotatedArray.suite.ts';
import { findMinimumInRotatedSortedArraySuite } from '../binary-search/test-suites/findMinimumInRotatedSortedArray.suite.ts';
import { findPeakElementSuite } from '../binary-search/test-suites/findPeakElement.suite.ts';
import { findSmallestDivisorSuite } from '../binary-search/test-suites/findSmallestDivisor.suite.ts';
import { kokoEatingBananasSuite } from '../binary-search/test-suites/kokoEatingBananas.suite.ts';
import { searchInsertPositionSuite } from '../binary-search/test-suites/searchInsertPosition.suite.ts';
import { findSquareRootSuite } from '../binary-search/test-suites/findSquareRoot.suite.ts';
import { findNthRootSuite } from '../binary-search/test-suites/findNthRoot.suite.ts';
import { searchInSortedRotatedArrayDuplicateElementsSuite } from '../binary-search/test-suites/searchInSortedRotatedArrayDuplicateElements.suite.ts';
import { findRowWithMaxOnesSuite } from '../binary-search/test-suites/findRowWithMaxOnes.suite.ts';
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
  binarySearchSuite,
  lowerBoundSuite,
  upperBoundSuite,
  floorAndCeilSuite,
  firstAndLastOccurrenceSuite,
  searchInSortedRotatedArraySuite,
  findMinimumInRotatedSortedArraySuite,
  findPeakElementSuite,
  findSmallestDivisorSuite,
  kokoEatingBananasSuite,
  searchInsertPositionSuite,
  findSquareRootSuite,
  findNthRootSuite,
  searchInSortedRotatedArrayDuplicateElementsSuite,
  findRowWithMaxOnesSuite,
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
