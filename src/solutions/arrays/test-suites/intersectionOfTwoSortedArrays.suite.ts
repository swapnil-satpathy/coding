import { intersectionOfTwoSortedArrays } from '../intersectionOfTwoSortedArrays.ts';
import type { QuestionTestSuite } from '../testCases.types';

export const intersectionOfTwoSortedArraysSuite: QuestionTestSuite = {
  question: 'Intersection of Two Sorted Arrays',
  suite: {
    title: 'Intersection Of Two Sorted Arrays Tests',
    cases: [
      {
        name: 'Finds common values across both arrays',
        input: { arr1: [1, 2, 3, 4], arr2: [2, 4, 6] },
        expected: [2, 4],
        run: () => intersectionOfTwoSortedArrays([1, 2, 3, 4], [2, 4, 6]),
      },
      {
        name: 'Returns distinct intersection when duplicates exist',
        input: { arr1: [1, 1, 2, 2, 3], arr2: [1, 1, 1, 2, 4] },
        expected: [1, 2],
        run: () => intersectionOfTwoSortedArrays([1, 1, 2, 2, 3], [1, 1, 1, 2, 4]),
      },
      {
        name: 'Returns empty array when there is no overlap',
        input: { arr1: [1, 2, 3], arr2: [4, 5, 6] },
        expected: [],
        run: () => intersectionOfTwoSortedArrays([1, 2, 3], [4, 5, 6]),
      },
      {
        name: 'Handles empty first array',
        input: { arr1: [], arr2: [1, 2, 3] },
        expected: [],
        run: () => intersectionOfTwoSortedArrays([], [1, 2, 3]),
      },
      {
        name: 'Handles empty second array',
        input: { arr1: [1, 2, 3], arr2: [] },
        expected: [],
        run: () => intersectionOfTwoSortedArrays([1, 2, 3], []),
      },
      {
        name: 'Handles both arrays empty',
        input: { arr1: [], arr2: [] },
        expected: [],
        run: () => intersectionOfTwoSortedArrays([], []),
      },
      {
        name: 'Handles negative numbers',
        input: { arr1: [-3, -2, -1, 0], arr2: [-2, 0, 2] },
        expected: [-2, 0],
        run: () => intersectionOfTwoSortedArrays([-3, -2, -1, 0], [-2, 0, 2]),
      },
      {
        name: 'Returns the same values when arrays are identical',
        input: { arr1: [1, 2, 3], arr2: [1, 2, 3] },
        expected: [1, 2, 3],
        run: () => intersectionOfTwoSortedArrays([1, 2, 3], [1, 2, 3]),
      },
    ],
  },
};
