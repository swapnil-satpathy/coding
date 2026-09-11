import { floorAndCeil } from '../floor-and-ceil.ts';
import type { QuestionTestSuite } from '../../arrays/testCases.types';

export const floorAndCeilSuite: QuestionTestSuite = {
  question: 'Find the floor and ceil of a number in a sorted array',
  suite: {
    title: 'Floor and Ceil Tests',
    cases: [
      {
        name: 'Returns exact value for both floor and ceil',
        input: { arr: [1, 3, 5, 7], value: 5 },
        expected: [5, 5],
        run: () => floorAndCeil([1, 3, 5, 7], 5),
      },
      {
        name: 'Returns surrounding values when target is between elements',
        input: { arr: [1, 3, 5, 7], value: 4 },
        expected: [3, 5],
        run: () => floorAndCeil([1, 3, 5, 7], 4),
      },
      {
        name: 'Returns no floor when target is smaller than all elements',
        input: { arr: [10, 20, 30], value: 5 },
        expected: [-1, 10],
        run: () => floorAndCeil([10, 20, 30], 5),
      },
      {
        name: 'Returns no ceil when target is greater than all elements',
        input: { arr: [10, 20, 30], value: 40 },
        expected: [30, -1],
        run: () => floorAndCeil([10, 20, 30], 40),
      },
      {
        name: 'Handles duplicate values',
        input: { arr: [1, 2, 2, 2, 4], value: 2 },
        expected: [2, 2],
        run: () => floorAndCeil([1, 2, 2, 2, 4], 2),
      },
      {
        name: 'Works with negative numbers',
        input: { arr: [-8, -3, 0, 4], value: -4 },
        expected: [-8, -3],
        run: () => floorAndCeil([-8, -3, 0, 4], -4),
      },
      {
        name: 'Returns no floor and no ceil for empty array',
        input: { arr: [], value: 7 },
        expected: [-1, -1],
        run: () => floorAndCeil([], 7),
      },
    ],
  },
};