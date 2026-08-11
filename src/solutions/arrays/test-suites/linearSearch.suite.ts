import { linearSearch } from '../linearSearch.ts';
import type { QuestionTestSuite } from '../testCases.types';

export const linearSearchSuite: QuestionTestSuite = {
  question: 'Linear Search in an Array',
  suite: {
    title: 'Linear Search Tests',
    cases: [
      {
        name: 'Find existing value',
        input: { arr: [1, 2, 3, 4, 5], value: 3 },
        expected: true,
        run: () => linearSearch([1, 2, 3, 4, 5], 3),
      },
      {
        name: 'Missing value should return false',
        input: { arr: [1, 2, 3, 4, 5], value: 10 },
        expected: false,
        run: () => linearSearch([1, 2, 3, 4, 5], 10),
      },
      {
        name: 'Works with strings',
        input: { arr: ['a', 'b', 'c'], value: 'b' },
        expected: true,
        run: () => linearSearch(['a', 'b', 'c'], 'b'),
      },
    ],
  },
};
