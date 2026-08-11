import { secondLargestElement } from '../secondLargestElement.ts';
import type { QuestionTestSuite } from '../testCases.types';

export const secondLargestElementSuite: QuestionTestSuite = {
  question: 'Second Largest Element in an Array',
  suite: {
    title: 'Second Largest Element Tests',
    cases: [
      {
        name: 'Find second largest in unsorted positive numbers',
        input: [3, 9, 1, 12, 7],
        expected: 9,
        run: () => secondLargestElement([3, 9, 1, 12, 7]),
      },
      {
        name: 'Works with negative numbers',
        input: [-10, -3, -20, -1],
        expected: -3,
        run: () => secondLargestElement([-10, -3, -20, -1]),
      },
      {
        name: 'Returns null for single element array',
        input: [5],
        expected: null,
        run: () => secondLargestElement([5]),
      },
      {
        name: 'Returns null when all values are equal',
        input: [4, 4, 4, 4],
        expected: null,
        run: () => secondLargestElement([4, 4, 4, 4]),
      },
      {
        name: 'Handles duplicates and returns distinct second largest',
        input: [10, 10, 7, 7, 3],
        expected: 7,
        run: () => secondLargestElement([10, 10, 7, 7, 3]),
      },
      {
        name: 'Works with strings (lexicographic)',
        input: ['ant', 'zebra', 'cat'],
        expected: 'cat',
        run: () => secondLargestElement(['ant', 'zebra', 'cat']),
      },
      {
        name: 'Returns null for empty array',
        input: [],
        expected: null,
        run: () => secondLargestElement([]),
      },
    ],
  },
};
