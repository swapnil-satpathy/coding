import { findRowWithMaxOnes } from '../find-row-with-max-ones.ts';
import type { QuestionTestSuite } from '../../arrays/testCases.types';

export const findRowWithMaxOnesSuite: QuestionTestSuite = {
  question: 'Find the row with the maximum number of 1s in a row-wise sorted binary matrix',
  suite: {
    title: 'Find Row With Maximum Ones Tests',
    cases: [
      {
        name: 'Finds the row with the most ones',
        input: {
          matrix: [
            [0, 0, 1, 1],
            [0, 1, 1, 1],
            [0, 0, 0, 1],
          ],
        },
        expected: 1,
        run: () => findRowWithMaxOnes([
          [0, 0, 1, 1],
          [0, 1, 1, 1],
          [0, 0, 0, 1],
        ]),
      },
      {
        name: 'Returns the first row when every value is one',
        input: {
          matrix: [
            [1, 1, 1],
            [1, 1, 1],
            [1, 1, 1],
          ],
        },
        expected: 0,
        run: () => findRowWithMaxOnes([
          [1, 1, 1],
          [1, 1, 1],
          [1, 1, 1],
        ]),
      },
      {
        name: 'Returns -1 when every value is zero',
        input: {
          matrix: [
            [0, 0, 0],
            [0, 0, 0],
          ],
        },
        expected: -1,
        run: () => findRowWithMaxOnes([
          [0, 0, 0],
          [0, 0, 0],
        ]),
      },
      {
        name: 'Returns the first row on a tie',
        input: {
          matrix: [
            [0, 1, 1, 1],
            [0, 0, 1, 1],
            [0, 1, 1, 1],
          ],
        },
        expected: 0,
        run: () => findRowWithMaxOnes([
          [0, 1, 1, 1],
          [0, 0, 1, 1],
          [0, 1, 1, 1],
        ]),
      },
      {
        name: 'Handles a single row',
        input: { matrix: [[0, 0, 1, 1]] },
        expected: 0,
        run: () => findRowWithMaxOnes([[0, 0, 1, 1]]),
      },
      {
        name: 'Handles an empty matrix',
        input: { matrix: [] },
        expected: -1,
        run: () => findRowWithMaxOnes([]),
      },
      {
        name: 'Handles a matrix with an empty first row',
        input: { matrix: [[]] },
        expected: -1,
        run: () => findRowWithMaxOnes([[]]),
      },
    ],
  },
};
