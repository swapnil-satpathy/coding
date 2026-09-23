import { findNthRoot } from '../find-nth-root.ts';
import type { QuestionTestSuite } from '../../arrays/testCases.types';

export const findNthRootSuite: QuestionTestSuite = {
  question: 'Find Nth Root of a Number',
  suite: {
    title: 'Find Nth Root Tests',
    cases: [
      {
        name: 'Finds a cube root',
        input: { m: 27, n: 3 },
        expected: 3,
        run: () => findNthRoot(27, 3),
      },
      {
        name: 'Finds a square root',
        input: { m: 16, n: 2 },
        expected: 4,
        run: () => findNthRoot(16, 2),
      },
      {
        name: 'Returns -1 for a non-perfect nth power',
        input: { m: 28, n: 3 },
        expected: -1,
        run: () => findNthRoot(28, 3),
      },
      {
        name: 'Returns the number for a first-degree root',
        input: { m: 13, n: 1 },
        expected: 13,
        run: () => findNthRoot(13, 1),
      },
      {
        name: 'Handles zero',
        input: { m: 0, n: 4 },
        expected: 0,
        run: () => findNthRoot(0, 4),
      },
      {
        name: 'Finds a larger perfect nth root',
        input: { m: 1000000, n: 3 },
        expected: 100,
        run: () => findNthRoot(1000000, 3),
      },
    ],
  },
};