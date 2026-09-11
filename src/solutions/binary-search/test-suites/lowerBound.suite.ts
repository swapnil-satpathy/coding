import { lowerBound } from '../lower-bound.ts';
import type { QuestionTestSuite } from '../../arrays/testCases.types';

export const lowerBoundSuite: QuestionTestSuite = {
  question: 'Find Lower Bound of a number in a sorted array',
  suite: {
    title: 'Lower Bound Tests',
    cases: [
      {
        name: 'Finds exact match',
        input: { arr: [1, 3, 5, 7], value: 5 },
        expected: 2,
        run: () => lowerBound([1, 3, 5, 7], 5),
      },
      {
        name: 'Finds first duplicate match',
        input: { arr: [1, 2, 2, 2, 4], value: 2 },
        expected: 1,
        run: () => lowerBound([1, 2, 2, 2, 4], 2),
      },
      {
        name: 'Returns next greater index when target is missing',
        input: { arr: [1, 3, 5, 7], value: 4 },
        expected: 2,
        run: () => lowerBound([1, 3, 5, 7], 4),
      },
      {
        name: 'Returns zero when target is smaller than all elements',
        input: { arr: [10, 20, 30], value: 5 },
        expected: 0,
        run: () => lowerBound([10, 20, 30], 5),
      },
      {
        name: 'Returns array length when target is greater than all elements',
        input: { arr: [10, 20, 30], value: 40 },
        expected: 3,
        run: () => lowerBound([10, 20, 30], 40),
      },
      {
        name: 'Returns zero for empty array',
        input: { arr: [], value: 7 },
        expected: 0,
        run: () => lowerBound([], 7),
      },
      {
        name: 'Works with negative numbers',
        input: { arr: [-8, -3, 0, 4], value: -4 },
        expected: 1,
        run: () => lowerBound([-8, -3, 0, 4], -4),
      },
    ],
  },
};