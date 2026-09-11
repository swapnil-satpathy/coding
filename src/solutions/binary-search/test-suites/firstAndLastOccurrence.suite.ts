import { firstAndLastOccurrence } from '../first-and-last-occurrence.ts';
import type { QuestionTestSuite } from '../../arrays/testCases.types';

export const firstAndLastOccurrenceSuite: QuestionTestSuite = {
  question: 'Find the first and last occurrence of a number in a sorted array',
  suite: {
    title: 'First and Last Occurrence Tests',
    cases: [
      {
        name: 'Finds first and last indexes in a duplicate range',
        input: { arr: [1, 2, 2, 2, 4], value: 2 },
        expected: [1, 3],
        run: () => firstAndLastOccurrence([1, 2, 2, 2, 4], 2),
      },
      {
        name: 'Finds a single occurrence',
        input: { arr: [1, 3, 5, 7], value: 5 },
        expected: [2, 2],
        run: () => firstAndLastOccurrence([1, 3, 5, 7], 5),
      },
      {
        name: 'Returns -1 for both indexes when value is absent',
        input: { arr: [1, 3, 5, 7], value: 4 },
        expected: [-1, -1],
        run: () => firstAndLastOccurrence([1, 3, 5, 7], 4),
      },
      {
        name: 'Finds occurrences at the beginning',
        input: { arr: [2, 2, 2, 3, 4], value: 2 },
        expected: [0, 2],
        run: () => firstAndLastOccurrence([2, 2, 2, 3, 4], 2),
      },
      {
        name: 'Finds occurrences at the end',
        input: { arr: [1, 2, 3, 4, 4, 4], value: 4 },
        expected: [3, 5],
        run: () => firstAndLastOccurrence([1, 2, 3, 4, 4, 4], 4),
      },
      {
        name: 'Handles an empty array',
        input: { arr: [], value: 2 },
        expected: [-1, -1],
        run: () => firstAndLastOccurrence([], 2),
      },
      {
        name: 'Works with negative numbers',
        input: { arr: [-5, -3, -3, 0, 2], value: -3 },
        expected: [1, 2],
        run: () => firstAndLastOccurrence([-5, -3, -3, 0, 2], -3),
      },
    ],
  },
};