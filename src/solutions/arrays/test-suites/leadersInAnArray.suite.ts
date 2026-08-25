import { leadersInAnArray } from '../leadersInAnArray.ts';
import type { QuestionTestSuite } from '../testCases.types';

export const leadersInAnArraySuite: QuestionTestSuite = {
  question: 'Leaders in an Array',
  suite: {
    title: 'Leaders in an Array Tests',
    cases: [
      {
        name: 'Returns leaders from a typical array',
        input: [16, 17, 4, 3, 5, 2],
        expected: [17, 5, 2],
        run: () => leadersInAnArray([16, 17, 4, 3, 5, 2]),
      },
      {
        name: 'Last element is always a leader',
        input: [1, 2, 3, 4, 5],
        expected: [5],
        run: () => leadersInAnArray([1, 2, 3, 4, 5]),
      },
      {
        name: 'Descending array — every element is a leader',
        input: [5, 4, 3, 2, 1],
        expected: [5, 4, 3, 2, 1],
        run: () => leadersInAnArray([5, 4, 3, 2, 1]),
      },
      {
        name: 'Single element array returns that element',
        input: [7],
        expected: [7],
        run: () => leadersInAnArray([7]),
      },
      {
        name: 'All equal elements — only last element is a leader',
        input: [3, 3, 3, 3],
        expected: [3],
        run: () => leadersInAnArray([3, 3, 3, 3]),
      },
      {
        name: 'Array with negative numbers',
        input: [-1, -5, -3, -10],
        expected: [-1, -3, -10],
        run: () => leadersInAnArray([-1, -5, -3, -10]),
      },
      {
        name: 'Large value at the start followed by smaller values',
        input: [100, 1, 2, 3],
        expected: [100, 3],
        run: () => leadersInAnArray([100, 1, 2, 3]),
      },
    ],
  },
};
