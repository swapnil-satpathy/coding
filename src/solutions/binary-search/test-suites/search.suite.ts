import { search } from '../search.ts';
import type { QuestionTestSuite } from '../../arrays/testCases.types';

export const binarySearchSuite: QuestionTestSuite = {
  question: 'Search a number in a sorted array',
  suite: {
    title: 'Binary Search Tests',
    cases: [
      {
        name: 'Finds value in odd-length number array',
        input: { arr: [1, 2, 3, 4, 5], value: 3 },
        expected: 2,
        run: () => search([1, 2, 3, 4, 5], 3),
      },
      {
        name: 'Finds value in even-length number array',
        input: { arr: [1, 2, 3, 4], value: 3 },
        expected: 2,
        run: () => search([1, 2, 3, 4], 3),
      },
      {
        name: 'Finds first element',
        input: { arr: [10, 20, 30, 40], value: 10 },
        expected: 0,
        run: () => search([10, 20, 30, 40], 10),
      },
      {
        name: 'Finds last element',
        input: { arr: [10, 20, 30, 40], value: 40 },
        expected: 3,
        run: () => search([10, 20, 30, 40], 40),
      },
      {
        name: 'Returns -1 when number is absent',
        input: { arr: [2, 4, 6, 8], value: 5 },
        expected: -1,
        run: () => search([2, 4, 6, 8], 5),
      },
      {
        name: 'Returns -1 for empty array',
        input: { arr: [], value: 1 },
        expected: -1,
        run: () => search([], 1),
      },
      {
        name: 'Works with negative numbers',
        input: { arr: [-9, -3, 0, 7, 11], value: -3 },
        expected: 1,
        run: () => search([-9, -3, 0, 7, 11], -3),
      },
      {
        name: 'Finds one matching duplicate index',
        input: { arr: [1, 2, 2, 2, 3], value: 2 },
        expected: 2,
        run: () => search([1, 2, 2, 2, 3], 2),
      },
      {
        name: 'Works with sorted strings',
        input: { arr: ['apple', 'banana', 'cherry'], value: 'banana' },
        expected: 1,
        run: () => search(['apple', 'banana', 'cherry'], 'banana'),
      },
    ],
  },
};