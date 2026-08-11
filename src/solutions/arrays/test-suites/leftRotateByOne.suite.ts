import { leftRotateByOne } from '../leftRotateByOne.ts';
import type { QuestionTestSuite } from '../testCases.types';

export const leftRotateByOneSuite: QuestionTestSuite = {
  question: 'Left Rotate the Array by One',
  suite: {
    title: 'Left Rotate By One Tests',
    cases: [
      {
        name: 'Rotates a regular number array',
        input: [1, 2, 3, 4, 5],
        expected: [2, 3, 4, 5, 1],
        run: () => {
          const arr = [1, 2, 3, 4, 5];
          leftRotateByOne(arr);
          return arr;
        },
      },
      {
        name: 'Single element remains unchanged',
        input: [42],
        expected: [42],
        run: () => {
          const arr = [42];
          leftRotateByOne(arr);
          return arr;
        },
      },
      {
        name: 'Empty array remains unchanged',
        input: [],
        expected: [],
        run: () => {
          const arr: unknown[] = [];
          leftRotateByOne(arr);
          return arr;
        },
      },
      {
        name: 'Works with strings',
        input: ['a', 'b', 'c'],
        expected: ['b', 'c', 'a'],
        run: () => {
          const arr = ['a', 'b', 'c'];
          leftRotateByOne(arr);
          return arr;
        },
      },
      {
        name: 'Works with mixed values',
        input: [1, 'x', true, null],
        expected: ['x', true, null, 1],
        run: () => {
          const arr: unknown[] = [1, 'x', true, null];
          leftRotateByOne(arr);
          return arr;
        },
      },
    ],
  },
};
