import { unionOfTwoSortedArrays } from '../unionOfTwoSortedArrays.ts';
import type { QuestionTestSuite } from '../testCases.types';

export const unionOfTwoSortedArraysSuite: QuestionTestSuite = {
  question: 'Union of Two Sorted Arrays',
  suite: {
    title: 'Union Of Two Sorted Arrays Tests',
    cases: [
      {
        name: 'Merges two sorted arrays without duplicates',
        input: { arr1: [1, 2, 3], arr2: [2, 4, 5] },
        expected: [1, 2, 3, 4, 5],
        run: () => unionOfTwoSortedArrays([1, 2, 3], [2, 4, 5]),
      },
      {
        name: 'Skips duplicates within both arrays',
        input: { arr1: [1, 1, 2, 3], arr2: [2, 2, 3, 4, 4] },
        expected: [1, 2, 3, 4],
        run: () => unionOfTwoSortedArrays([1, 1, 2, 3], [2, 2, 3, 4, 4]),
      },
      {
        name: 'Handles empty first array',
        input: { arr1: [], arr2: [1, 1, 2, 3] },
        expected: [1, 2, 3],
        run: () => unionOfTwoSortedArrays([], [1, 1, 2, 3]),
      },
      {
        name: 'Handles empty second array',
        input: { arr1: [1, 2, 2, 3], arr2: [] },
        expected: [1, 2, 3],
        run: () => unionOfTwoSortedArrays([1, 2, 2, 3], []),
      },
      {
        name: 'Handles both arrays empty',
        input: { arr1: [], arr2: [] },
        expected: [],
        run: () => unionOfTwoSortedArrays([], []),
      },
      {
        name: 'Handles negative numbers',
        input: { arr1: [-3, -1, 0], arr2: [-2, -1, 2] },
        expected: [-3, -2, -1, 0, 2],
        run: () => unionOfTwoSortedArrays([-3, -1, 0], [-2, -1, 2]),
      },
      {
        name: 'Returns one copy when arrays are identical',
        input: { arr1: [1, 2, 3], arr2: [1, 2, 3] },
        expected: [1, 2, 3],
        run: () => unionOfTwoSortedArrays([1, 2, 3], [1, 2, 3]),
      },
    ],
  },
};
