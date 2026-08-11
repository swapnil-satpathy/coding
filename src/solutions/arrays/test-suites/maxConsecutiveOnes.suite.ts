import { maxConsecutiveOnes } from '../maxConsecutiveOnes.ts';
import type { QuestionTestSuite } from '../testCases.types';

export const maxConsecutiveOnesSuite: QuestionTestSuite = {
  question: 'Max Consecutive Ones in the Array',
  suite: {
    title: 'Max Consecutive Ones Tests',
    cases: [
      {
        name: 'Find longest run in mixed array',
        input: [1, 1, 0, 1, 1, 1],
        expected: 3,
        run: () => maxConsecutiveOnes([1, 1, 0, 1, 1, 1]),
      },
      {
        name: 'All ones returns full length',
        input: [1, 1, 1, 1, 1],
        expected: 5,
        run: () => maxConsecutiveOnes([1, 1, 1, 1, 1]),
      },
      {
        name: 'No ones returns zero',
        input: [0, 0, 0, 0],
        expected: 0,
        run: () => maxConsecutiveOnes([0, 0, 0, 0]),
      },
      {
        name: 'Empty array returns zero',
        input: [],
        expected: 0,
        run: () => maxConsecutiveOnes([]),
      },
      {
        name: 'Handles trailing ones correctly',
        input: [0, 1, 1, 1, 1],
        expected: 4,
        run: () => maxConsecutiveOnes([0, 1, 1, 1, 1]),
      },
      {
        name: 'Handles alternating values',
        input: [1, 0, 1, 0, 1, 0],
        expected: 1,
        run: () => maxConsecutiveOnes([1, 0, 1, 0, 1, 0]),
      },
      {
        name: "Counts string '1' values",
        input: ['1', '1', '0', '1'],
        expected: 2,
        run: () => maxConsecutiveOnes(['1', '1', '0', '1']),
      },
      {
        name: 'Handles mixed number and string ones',
        input: [1, '1', '1', 0, '1', 1, 1],
        expected: 3,
        run: () => maxConsecutiveOnes([1, '1', '1', 0, '1', 1, 1]),
      },
      {
        name: "Does not count non-'1' strings",
        input: ['1', '01', '1', 2, '1'],
        expected: 1,
        run: () => maxConsecutiveOnes(['1', '01', '1', 2, '1']),
      },
    ],
  },
};
