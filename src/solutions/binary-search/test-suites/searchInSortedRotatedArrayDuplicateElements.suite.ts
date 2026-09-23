import { searchInSortedRotatedArray } from '../search-in-sorted-rotated-array-duplicate-elements.ts';
import type { QuestionTestSuite } from '../../arrays/testCases.types';

function isMatchingIndex(arr: number[], value: number, index: number): boolean {
  return index >= 0 && index < arr.length && arr[index] === value;
}

export const searchInSortedRotatedArrayDuplicateElementsSuite: QuestionTestSuite = {
  question: 'Search in a Sorted Rotated Array with Duplicate Elements',
  suite: {
    title: 'Search in Sorted Rotated Array with Duplicates Tests',
    cases: [
      {
        name: 'Finds a value in the rotated right half',
        input: { arr: [2, 5, 6, 0, 0, 1, 2], value: 0 },
        expected: true,
        run: () => isMatchingIndex([2, 5, 6, 0, 0, 1, 2], 0, searchInSortedRotatedArray([2, 5, 6, 0, 0, 1, 2], 0)),
      },
      {
        name: 'Finds a value in the rotated left half',
        input: { arr: [2, 5, 6, 0, 0, 1, 2], value: 5 },
        expected: true,
        run: () => isMatchingIndex([2, 5, 6, 0, 0, 1, 2], 5, searchInSortedRotatedArray([2, 5, 6, 0, 0, 1, 2], 5)),
      },
      {
        name: 'Finds a value among duplicate entries',
        input: { arr: [1, 1, 3, 1], value: 3 },
        expected: true,
        run: () => isMatchingIndex([1, 1, 3, 1], 3, searchInSortedRotatedArray([1, 1, 3, 1], 3)),
      },
      {
        name: 'Handles an array containing one repeated value',
        input: { arr: [2, 2, 2, 2], value: 2 },
        expected: true,
        run: () => isMatchingIndex([2, 2, 2, 2], 2, searchInSortedRotatedArray([2, 2, 2, 2], 2)),
      },
      {
        name: 'Returns false when value is absent',
        input: { arr: [2, 5, 6, 0, 0, 1, 2], value: 3 },
        expected: false,
        run: () => isMatchingIndex([2, 5, 6, 0, 0, 1, 2], 3, searchInSortedRotatedArray([2, 5, 6, 0, 0, 1, 2], 3)),
      },
      {
        name: 'Returns false for an empty array',
        input: { arr: [], value: 1 },
        expected: false,
        run: () => isMatchingIndex([], 1, searchInSortedRotatedArray([], 1)),
      },
      {
        name: 'Handles a single-element array',
        input: { arr: [7], value: 7 },
        expected: true,
        run: () => isMatchingIndex([7], 7, searchInSortedRotatedArray([7], 7)),
      },
    ],
  },
};