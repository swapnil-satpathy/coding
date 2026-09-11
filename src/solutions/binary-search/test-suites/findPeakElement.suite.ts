import { peakElement } from '../find-peak-element.ts';
import type { QuestionTestSuite } from '../../arrays/testCases.types';

export const findPeakElementSuite: QuestionTestSuite = {
  question: 'Find Peak Element',
  suite: {
    title: 'Find Peak Element Tests',
    cases: [
      {
        name: 'Finds an interior peak',
        input: { nums: [1, 2, 3, 1] },
        expected: 2,
        run: () => peakElement([1, 2, 3, 1]),
      },
      {
        name: 'Finds a peak at the beginning',
        input: { nums: [5, 4, 3, 2, 1] },
        expected: 0,
        run: () => peakElement([5, 4, 3, 2, 1]),
      },
      {
        name: 'Finds a peak at the end',
        input: { nums: [1, 2, 3, 4, 5] },
        expected: 4,
        run: () => peakElement([1, 2, 3, 4, 5]),
      },
      {
        name: 'Handles a single-element array',
        input: { nums: [8] },
        expected: 0,
        run: () => peakElement([8]),
      },
      {
        name: 'Returns -1 for an empty array',
        input: { nums: [] },
        expected: -1,
        run: () => peakElement([]),
      },
      {
        name: 'Finds a peak with negative numbers',
        input: { nums: [-5, -2, -3] },
        expected: 1,
        run: () => peakElement([-5, -2, -3]),
      },
      {
        name: 'Finds a strict peak when duplicates are present',
        input: { nums: [1, 2, 2, 3, 1] },
        expected: 3,
        run: () => peakElement([1, 2, 2, 3, 1]),
      },
    ],
  },
};
