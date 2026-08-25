import { findMissingNumber } from '../findMissingNumber.ts';
import type { QuestionTestSuite } from '../testCases.types';

export const findMissingNumberSuite: QuestionTestSuite = {
  question: 'Find the missing number in [0, n]',
  suite: {
    title: 'Find Missing Number Tests',
    cases: [
      {
        name: 'Finds a missing number in the middle',
        input: [3, 0, 1],
        expected: 2,
        run: () => findMissingNumber([3, 0, 1]),
      },
      {
        name: 'Finds missing zero',
        input: [1, 2, 3],
        expected: 0,
        run: () => findMissingNumber([1, 2, 3]),
      },
      {
        name: 'Finds missing n',
        input: [0, 1, 2, 3],
        expected: 4,
        run: () => findMissingNumber([0, 1, 2, 3]),
      },
      {
        name: 'Handles single-element array missing one',
        input: [0],
        expected: 1,
        run: () => findMissingNumber([0]),
      },
      {
        name: 'Handles single-element array missing zero',
        input: [1],
        expected: 0,
        run: () => findMissingNumber([1]),
      },
      {
        name: 'Handles empty array',
        input: [],
        expected: 0,
        run: () => findMissingNumber([]),
      },
      {
        name: 'Works with unsorted valid input',
        input: [9, 6, 4, 2, 3, 5, 7, 0, 1],
        expected: 8,
        run: () => findMissingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1]),
      },
    ],
  },
};
