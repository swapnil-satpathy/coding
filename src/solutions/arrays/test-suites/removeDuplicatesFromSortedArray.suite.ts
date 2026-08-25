import { removeDuplicatesFromSortedArray } from '../removeDuplicatesFromSortedArray.ts';
import type { QuestionTestSuite } from '../testCases.types';

export const removeDuplicatesFromSortedArraySuite: QuestionTestSuite = {
  question: 'Remove Duplicates and return the number of unique elements',
  suite: {
    title: 'Remove Duplicates From Sorted Array Tests',
    cases: [
      {
        name: 'Returns unique count for mixed duplicates',
        input: [1, 1, 2, 2, 3, 3, 4],
        expected: 4,
        run: () => {
          const arr = [1, 1, 2, 2, 3, 3, 4];
          return removeDuplicatesFromSortedArray(arr);
        },
      },
      {
        name: 'Compacts unique values at the front in-place',
        input: [0, 0, 1, 1, 1, 2, 2, 3],
        expected: [0, 1, 2, 3],
        run: () => {
          const arr = [0, 0, 1, 1, 1, 2, 2, 3];
          const count = removeDuplicatesFromSortedArray(arr);
          return arr.slice(0, count);
        },
      },
      {
        name: 'Empty array returns 0',
        input: [],
        expected: 0,
        run: () => {
          const arr: number[] = [];
          return removeDuplicatesFromSortedArray(arr);
        },
      },
      {
        name: 'Single-element array returns 1',
        input: [42],
        expected: 1,
        run: () => {
          const arr = [42];
          return removeDuplicatesFromSortedArray(arr);
        },
      },
      {
        name: 'All duplicate values return 1',
        input: [7, 7, 7, 7],
        expected: 1,
        run: () => {
          const arr = [7, 7, 7, 7];
          return removeDuplicatesFromSortedArray(arr);
        },
      },
      {
        name: 'Already unique sorted array keeps full length',
        input: [1, 2, 3, 4, 5],
        expected: 5,
        run: () => {
          const arr = [1, 2, 3, 4, 5];
          return removeDuplicatesFromSortedArray(arr);
        },
      },
      {
        name: 'Handles negative values correctly',
        input: [-3, -3, -2, -1, -1, 0],
        expected: [-3, -2, -1, 0],
        run: () => {
          const arr = [-3, -3, -2, -1, -1, 0];
          const count = removeDuplicatesFromSortedArray(arr);
          return arr.slice(0, count);
        },
      },
      {
        name: 'Mutates the same array reference',
        input: [1, 1, 2],
        expected: true,
        run: () => {
          const arr = [1, 1, 2];
          const sameRef = arr;
          removeDuplicatesFromSortedArray(arr);
          return arr === sameRef;
        },
      },
    ],
  },
};
