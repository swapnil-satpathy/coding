import { findSmallestDivisor } from '../find-smallest-divisor.ts';
import type { QuestionTestSuite } from '../../arrays/testCases.types';

export const findSmallestDivisorSuite: QuestionTestSuite = {
  question: 'Find Smallest Divisor',
  suite: {
    title: 'Find Smallest Divisor Tests',
    cases: [
      {
        name: 'Finds the smallest divisor for the standard example',
        input: { arr: [1, 2, 5, 9], threshold: 6 },
        expected: 5,
        run: () => findSmallestDivisor([1, 2, 5, 9], 6),
      },
      {
        name: 'Finds a divisor when the threshold equals the array length',
        input: { arr: [1, 2, 3, 4, 5], threshold: 5 },
        expected: 5,
        run: () => findSmallestDivisor([1, 2, 3, 4, 5], 5),
      },
      {
        name: 'Returns one when the threshold allows every value unchanged',
        input: { arr: [1, 2, 3], threshold: 6 },
        expected: 1,
        run: () => findSmallestDivisor([1, 2, 3], 6),
      },
      {
        name: 'Handles a single-value array',
        input: { arr: [10], threshold: 1 },
        expected: 10,
        run: () => findSmallestDivisor([10], 1),
      },
      {
        name: 'Handles duplicate values',
        input: { arr: [5, 5, 5], threshold: 3 },
        expected: 5,
        run: () => findSmallestDivisor([5, 5, 5], 3),
      },
      {
        name: 'Handles larger values',
        input: { arr: [10, 20, 30], threshold: 6 },
        expected: 15,
        run: () => findSmallestDivisor([10, 20, 30], 6),
      },
    ],
  },
};
