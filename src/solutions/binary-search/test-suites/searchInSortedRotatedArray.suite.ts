import { searchInSortedRotatedArray } from '../search-in-sorted-rotated-array.ts';
import type { QuestionTestSuite } from '../../arrays/testCases.types';

export const searchInSortedRotatedArraySuite: QuestionTestSuite = {
  question: 'Search in Sorted Rotated Array',
  suite: {
    title: 'Search in Sorted Rotated Array Tests',
    cases: [
      {
        name: 'Finds a value in the right sorted half',
        input: { arr: [4, 5, 6, 7, 0, 1, 2], value: 0 },
        expected: 4,
        run: () => searchInSortedRotatedArray([4, 5, 6, 7, 0, 1, 2], 0),
      },
      {
        name: 'Finds a value in the left sorted half',
        input: { arr: [4, 5, 6, 7, 0, 1, 2], value: 6 },
        expected: 2,
        run: () => searchInSortedRotatedArray([4, 5, 6, 7, 0, 1, 2], 6),
      },
      {
        name: 'Finds the first element after rotation',
        input: { arr: [6, 7, 0, 1, 2, 4, 5], value: 0 },
        expected: 2,
        run: () => searchInSortedRotatedArray([6, 7, 0, 1, 2, 4, 5], 0),
      },
      {
        name: 'Finds the last element before rotation',
        input: { arr: [6, 7, 0, 1, 2, 4, 5], value: 7 },
        expected: 1,
        run: () => searchInSortedRotatedArray([6, 7, 0, 1, 2, 4, 5], 7),
      },
      {
        name: 'Finds a value in an unrotated array',
        input: { arr: [1, 2, 3, 4, 5], value: 3 },
        expected: 2,
        run: () => searchInSortedRotatedArray([1, 2, 3, 4, 5], 3),
      },
      {
        name: 'Returns -1 when value is absent',
        input: { arr: [4, 5, 6, 7, 0, 1, 2], value: 3 },
        expected: -1,
        run: () => searchInSortedRotatedArray([4, 5, 6, 7, 0, 1, 2], 3),
      },
      {
        name: 'Handles a single-element array',
        input: { arr: [8], value: 8 },
        expected: 0,
        run: () => searchInSortedRotatedArray([8], 8),
      },
      {
        name: 'Returns -1 for an empty array',
        input: { arr: [], value: 1 },
        expected: -1,
        run: () => searchInSortedRotatedArray([], 1),
      },
      {
        name: 'Works with negative numbers',
        input: { arr: [4, 6, -3, -1, 0, 2], value: -1 },
        expected: 3,
        run: () => searchInSortedRotatedArray([4, 6, -3, -1, 0, 2], -1),
      },
    ],
  },
};
