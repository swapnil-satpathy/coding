import { upperBound } from '../upper-bound.ts';
import type { QuestionTestSuite } from '../../arrays/testCases.types';

export const upperBoundSuite: QuestionTestSuite = {
  question: 'Find Upper Bound of a number in a sorted array',
  suite: {
    title: 'Upper Bound Tests',
    cases: [
      {
        name: 'Returns next index after exact match',
        input: { arr: [1, 3, 5, 7], value: 5 },
        expected: 3,
        run: () => upperBound([1, 3, 5, 7], 5),
      },
      {
        name: 'Returns index after duplicate block',
        input: { arr: [1, 2, 2, 2, 4], value: 2 },
        expected: 4,
        run: () => upperBound([1, 2, 2, 2, 4], 2),
      },
      {
        name: 'Returns next greater index when target is missing',
        input: { arr: [1, 3, 5, 7], value: 4 },
        expected: 2,
        run: () => upperBound([1, 3, 5, 7], 4),
      },
      {
        name: 'Returns zero when target is smaller than all elements',
        input: { arr: [10, 20, 30], value: 5 },
        expected: 0,
        run: () => upperBound([10, 20, 30], 5),
      },
      {
        name: 'Returns array length when target equals last element',
        input: { arr: [10, 20, 30], value: 30 },
        expected: 3,
        run: () => upperBound([10, 20, 30], 30),
      },
      {
        name: 'Returns array length when target is greater than all elements',
        input: { arr: [10, 20, 30], value: 40 },
        expected: 3,
        run: () => upperBound([10, 20, 30], 40),
      },
      {
        name: 'Returns zero for empty array',
        input: { arr: [], value: 7 },
        expected: 0,
        run: () => upperBound([], 7),
      },
      {
        name: 'Works with negative numbers',
        input: { arr: [-8, -3, 0, 4], value: -4 },
        expected: 1,
        run: () => upperBound([-8, -3, 0, 4], -4),
      },
    ],
  },
};