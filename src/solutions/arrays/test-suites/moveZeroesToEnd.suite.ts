import { moveZeroesToEnd } from '../moveZeroesToEnd.ts';
import type { QuestionTestSuite } from '../testCases.types';

export const moveZeroesToEndSuite: QuestionTestSuite = {
  question: 'Move Zeroes to End',
  suite: {
    title: 'Move Zeroes To End Tests',
    cases: [
      {
        name: 'Moves zeroes in a mixed array',
        input: [0, 1, 0, 3, 12],
        expected: [1, 3, 12, 0, 0],
        run: () => {
          const arr = [0, 1, 0, 3, 12];
          moveZeroesToEnd(arr);
          return arr;
        },
      },
      {
        name: 'Keeps order of non-zero elements',
        input: [4, 0, 5, 0, 3],
        expected: [4, 5, 3, 0, 0],
        run: () => {
          const arr = [4, 0, 5, 0, 3];
          moveZeroesToEnd(arr);
          return arr;
        },
      },
      {
        name: 'All zeroes stays all zeroes',
        input: [0, 0, 0],
        expected: [0, 0, 0],
        run: () => {
          const arr = [0, 0, 0];
          moveZeroesToEnd(arr);
          return arr;
        },
      },
      {
        name: 'Array with no zeroes remains unchanged',
        input: [1, 2, 3],
        expected: [1, 2, 3],
        run: () => {
          const arr = [1, 2, 3];
          moveZeroesToEnd(arr);
          return arr;
        },
      },
      {
        name: 'Handles empty array',
        input: [],
        expected: [],
        run: () => {
          const arr: number[] = [];
          moveZeroesToEnd(arr);
          return arr;
        },
      },
      {
        name: 'Single zero remains unchanged',
        input: [0],
        expected: [0],
        run: () => {
          const arr = [0];
          moveZeroesToEnd(arr);
          return arr;
        },
      },
      {
        name: 'Mutates array in-place',
        input: [0, 2, 0, 1],
        expected: true,
        run: () => {
          const arr = [0, 2, 0, 1];
          const sameRef = arr;
          moveZeroesToEnd(arr);
          return arr === sameRef;
        },
      },
    ],
  },
};
