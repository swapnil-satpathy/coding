import { rearrangeArrayElementsBySign } from '../rearrangeArrayElementsBySign.ts';
import type { QuestionTestSuite } from '../testCases.types';

export const rearrangeArrayElementsBySignSuite: QuestionTestSuite = {
  question: 'Rearrange Array Elements by Sign',
  suite: {
    title: 'Rearrange Array Elements by Sign Tests',
    cases: [
      {
        name: 'Alternates positives and negatives starting with positive',
        input: [3, 1, -2, -5, 2, -4],
        expected: [3, -2, 1, -5, 2, -4],
        run: () => rearrangeArrayElementsBySign([3, 1, -2, -5, 2, -4]),
      },
      {
        name: 'Already alternating array stays in same order',
        input: [1, -1, 2, -2, 3, -3],
        expected: [1, -1, 2, -2, 3, -3],
        run: () => rearrangeArrayElementsBySign([1, -1, 2, -2, 3, -3]),
      },
      {
        name: 'All positives first then negatives get interleaved',
        input: [4, 2, 6, -3, -1, -5],
        expected: [4, -3, 2, -1, 6, -5],
        run: () => rearrangeArrayElementsBySign([4, 2, 6, -3, -1, -5]),
      },
      {
        name: 'Two-element array with one positive and one negative',
        input: [5, -2],
        expected: [5, -2],
        run: () => rearrangeArrayElementsBySign([5, -2]),
      },
      {
        name: 'Handles zero as a positive (placed at even indices)',
        input: [0, -1, 0, -2],
        expected: [0, -1, 0, -2],
        run: () => rearrangeArrayElementsBySign([0, -1, 0, -2]),
      },
      {
        name: 'Large values are preserved correctly',
        input: [1000, -999, 500, -1],
        expected: [1000, -999, 500, -1],
        run: () => rearrangeArrayElementsBySign([1000, -999, 500, -1]),
      },
    ],
  },
};
