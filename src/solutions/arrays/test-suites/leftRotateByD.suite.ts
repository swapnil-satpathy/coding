import { leftRotateByD } from '../leftRotateByD.ts';
import type { QuestionTestSuite } from '../testCases.types';

export const leftRotateByDSuite: QuestionTestSuite = {
  question: 'Left Rotate the Array by d places',
  suite: {
    title: 'Left Rotate By D Tests',
    cases: [
      {
        name: 'Rotates by d within array length',
        input: { arr: [1, 2, 3, 4, 5], d: 2 },
        expected: [3, 4, 5, 1, 2],
        run: () => {
          const arr = [1, 2, 3, 4, 5];
          leftRotateByD(arr, 2);
          return arr;
        },
      },
      {
        name: 'd equal to array length keeps array unchanged',
        input: { arr: [1, 2, 3, 4], d: 4 },
        expected: [1, 2, 3, 4],
        run: () => {
          const arr = [1, 2, 3, 4];
          leftRotateByD(arr, 4);
          return arr;
        },
      },
      {
        name: 'd greater than array length is normalized',
        input: { arr: [1, 2, 3, 4, 5], d: 7 },
        expected: [3, 4, 5, 1, 2],
        run: () => {
          const arr = [1, 2, 3, 4, 5];
          leftRotateByD(arr, 7);
          return arr;
        },
      },
      {
        name: 'Negative d rotates right equivalent',
        input: { arr: [1, 2, 3, 4, 5], d: -1 },
        expected: [5, 1, 2, 3, 4],
        run: () => {
          const arr = [1, 2, 3, 4, 5];
          leftRotateByD(arr, -1);
          return arr;
        },
      },
      {
        name: 'Works with strings',
        input: { arr: ['a', 'b', 'c', 'd'], d: 1 },
        expected: ['b', 'c', 'd', 'a'],
        run: () => {
          const arr = ['a', 'b', 'c', 'd'];
          leftRotateByD(arr, 1);
          return arr;
        },
      },
      {
        name: 'Empty array remains unchanged',
        input: { arr: [], d: 3 },
        expected: [],
        run: () => {
          const arr: unknown[] = [];
          leftRotateByD(arr, 3);
          return arr;
        },
      },
    ],
  },
};
