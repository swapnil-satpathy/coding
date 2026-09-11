import { findMinimumInRotatedSortedArray } from '../find-minimum-in-rotated-sorted-array.ts';
import type { QuestionTestSuite } from '../../arrays/testCases.types';

export const findMinimumInRotatedSortedArraySuite: QuestionTestSuite = {
  question: 'Find Minimum in Rotated Sorted Array',
  suite: {
    title: 'Find Minimum in Rotated Sorted Array Tests',
    cases: [
      {
        name: 'Finds the minimum in a rotated array',
        input: { nums: [4, 5, 6, 7, 0, 1, 2] },
        expected: 0,
        run: () => findMinimumInRotatedSortedArray([4, 5, 6, 7, 0, 1, 2]),
      },
      {
        name: 'Finds the minimum in a two-element rotation',
        input: { nums: [2, 1] },
        expected: 1,
        run: () => findMinimumInRotatedSortedArray([2, 1]),
      },
      {
        name: 'Finds the minimum near the end of a short rotation',
        input: { nums: [2, 3, 1] },
        expected: 1,
        run: () => findMinimumInRotatedSortedArray([2, 3, 1]),
      },
      {
        name: 'Returns the first value for an unrotated array',
        input: { nums: [1, 2, 3, 4, 5] },
        expected: 1,
        run: () => findMinimumInRotatedSortedArray([1, 2, 3, 4, 5]),
      },
      {
        name: 'Handles a single-element array',
        input: { nums: [8] },
        expected: 8,
        run: () => findMinimumInRotatedSortedArray([8]),
      },
      {
        name: 'Works with negative numbers',
        input: { nums: [4, 6, -3, -1, 0, 2] },
        expected: -3,
        run: () => findMinimumInRotatedSortedArray([4, 6, -3, -1, 0, 2]),
      },
      {
        name: 'Returns -1 for an empty array',
        input: { nums: [] },
        expected: -1,
        run: () => findMinimumInRotatedSortedArray([]),
      },
    ],
  },
};