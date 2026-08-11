import { largestElement } from '../largestElement.ts';
import type { QuestionTestSuite } from '../testCases.types';

export const largestElementSuite: QuestionTestSuite = {
  question: 'Largest Element in an Array',
  suite: {
    title: 'Largest Element Tests',
    cases: [
      {
        name: 'Find largest in unsorted positive numbers',
        input: [9, 2, 14, 7, 5],
        expected: 14,
        run: () => largestElement([9, 2, 14, 7, 5]),
      },
      {
        name: 'Find largest with negative numbers',
        input: [-10, -3, -1, -8],
        expected: -1,
        run: () => largestElement([-10, -3, -1, -8]),
      },
      {
        name: 'Single element array returns that element',
        input: [42],
        expected: 42,
        run: () => largestElement([42]),
      },
      {
        name: 'Works with string arrays (lexicographic)',
        input: ['ant', 'zebra', 'cat'],
        expected: 'zebra',
        run: () => largestElement(['ant', 'zebra', 'cat']),
      },
      {
        name: 'Empty array returns null',
        input: [],
        expected: null,
        run: () => largestElement([]),
      },
    ],
  },
};
