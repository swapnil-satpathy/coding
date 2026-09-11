import { kokoEatingBananas } from '../koko-eating-bananas.ts';
import type { QuestionTestSuite } from '../../arrays/testCases.types';

export const kokoEatingBananasSuite: QuestionTestSuite = {
  question: 'Koko Eating Bananas',
  suite: {
    title: 'Koko Eating Bananas Tests',
    cases: [
      {
        name: 'Finds the minimum speed for the standard example',
        input: { piles: [3, 6, 7, 11], h: 8 },
        expected: 4,
        run: () => kokoEatingBananas([3, 6, 7, 11], 8),
      },
      {
        name: 'Handles a tight hour limit',
        input: { piles: [30, 11, 23, 4, 20], h: 5 },
        expected: 30,
        run: () => kokoEatingBananas([30, 11, 23, 4, 20], 5),
      },
      {
        name: 'Finds a lower speed with one extra hour',
        input: { piles: [30, 11, 23, 4, 20], h: 6 },
        expected: 23,
        run: () => kokoEatingBananas([30, 11, 23, 4, 20], 6),
      },
      {
        name: 'Handles a single pile',
        input: { piles: [10], h: 5 },
        expected: 2,
        run: () => kokoEatingBananas([10], 5),
      },
      {
        name: 'Returns the largest pile when one hour is available per pile',
        input: { piles: [5, 5, 5], h: 3 },
        expected: 5,
        run: () => kokoEatingBananas([5, 5, 5], 3),
      },
      {
        name: 'Handles duplicate and uneven pile sizes',
        input: { piles: [1, 1, 1, 999], h: 6 },
        expected: 333,
        run: () => kokoEatingBananas([1, 1, 1, 999], 6),
      },
      {
        name: 'Returns zero when there are no piles',
        input: { piles: [], h: 0 },
        expected: 0,
        run: () => kokoEatingBananas([], 0),
      },
      {
        name: 'Returns -1 when there are not enough hours for every pile',
        input: { piles: [3, 6, 7], h: 2 },
        expected: -1,
        run: () => kokoEatingBananas([3, 6, 7], 2),
      },
    ],
  },
};
