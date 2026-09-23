import { searchInsertPosition } from '../search-insert-position.ts';
import type { QuestionTestSuite } from '../../arrays/testCases.types';

export const searchInsertPositionSuite: QuestionTestSuite = {
  question: 'Search Insert Position of a number in a sorted array',
  suite: {
    title: 'Search Insert Position Tests',
    cases: [
      {
        name: 'Returns the index of an existing value',
        input: { arr: [1, 3, 5, 6], value: 5 },
        expected: 2,
        run: () => searchInsertPosition([1, 3, 5, 6], 5),
      },
      {
        name: 'Inserts a value between two elements',
        input: { arr: [1, 3, 5, 6], value: 2 },
        expected: 1,
        run: () => searchInsertPosition([1, 3, 5, 6], 2),
      },
      {
        name: 'Inserts a value at the beginning',
        input: { arr: [1, 3, 5, 6], value: 0 },
        expected: 0,
        run: () => searchInsertPosition([1, 3, 5, 6], 0),
      },
      {
        name: 'Inserts a value at the end',
        input: { arr: [1, 3, 5, 6], value: 7 },
        expected: 4,
        run: () => searchInsertPosition([1, 3, 5, 6], 7),
      },
      {
        name: 'Returns the first index for duplicate values',
        input: { arr: [1, 3, 3, 3, 5], value: 3 },
        expected: 1,
        run: () => searchInsertPosition([1, 3, 3, 3, 5], 3),
      },
      {
        name: 'Handles an empty array',
        input: { arr: [], value: 4 },
        expected: 0,
        run: () => searchInsertPosition([], 4),
      },
      {
        name: 'Works with negative numbers',
        input: { arr: [-5, -2, 0, 4], value: -3 },
        expected: 1,
        run: () => searchInsertPosition([-5, -2, 0, 4], -3),
      },
    ],
  },
};
