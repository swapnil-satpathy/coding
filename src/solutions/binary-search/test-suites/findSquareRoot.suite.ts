import { findSquareRoot } from '../find-square-root.ts';
import type { QuestionTestSuite } from '../../arrays/testCases.types';

export const findSquareRootSuite: QuestionTestSuite = {
  question: 'Find Square Root of a Number',
  suite: {
    title: 'Find Square Root Tests',
    cases: [
      {
        name: 'Finds the square root of a perfect square',
        input: { no: 25 },
        expected: 5,
        run: () => findSquareRoot(25),
      },
      {
        name: 'Returns the floor square root of a non-perfect square',
        input: { no: 28 },
        expected: 5,
        run: () => findSquareRoot(28),
      },
      {
        name: 'Handles zero',
        input: { no: 0 },
        expected: 0,
        run: () => findSquareRoot(0),
      },
      {
        name: 'Handles one',
        input: { no: 1 },
        expected: 1,
        run: () => findSquareRoot(1),
      },
      {
        name: 'Handles a larger perfect square',
        input: { no: 10000 },
        expected: 100,
        run: () => findSquareRoot(10000),
      },
      {
        name: 'Returns zero for a negative input',
        input: { no: -4 },
        expected: 0,
        run: () => findSquareRoot(-4),
      },
    ],
  },
};