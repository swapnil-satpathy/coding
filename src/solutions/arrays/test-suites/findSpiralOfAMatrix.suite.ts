import { findSpiralOfAMatrix } from '../findSpiralOfAMatrix.ts';
import type { QuestionTestSuite } from '../testCases.types';

export const findSpiralOfAMatrixSuite: QuestionTestSuite = {
  question: 'Spiral of a Matrix',
  suite: {
    title: 'Spiral of a Matrix Tests',
    cases: [
      {
        name: '3x3 matrix spiral',
        input: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],
        expected: [1, 2, 3, 6, 9, 8, 7, 4, 5],
        run: () => findSpiralOfAMatrix([[1, 2, 3], [4, 5, 6], [7, 8, 9]]),
      },
      {
        name: '4x4 matrix spiral',
        input: [
          [1,  2,  3,  4],
          [5,  6,  7,  8],
          [9,  10, 11, 12],
          [13, 14, 15, 16],
        ],
        expected: [1, 2, 3, 4, 8, 12, 16, 15, 14, 13, 9, 5, 6, 7, 11, 10],
        run: () => findSpiralOfAMatrix([
          [1,  2,  3,  4],
          [5,  6,  7,  8],
          [9,  10, 11, 12],
          [13, 14, 15, 16],
        ]),
      },
      {
        name: 'Single row matrix',
        input: [[1, 2, 3, 4]],
        expected: [1, 2, 3, 4],
        run: () => findSpiralOfAMatrix([[1, 2, 3, 4]]),
      },
      {
        name: 'Single column matrix',
        input: [[1], [2], [3]],
        expected: [1, 2, 3],
        run: () => findSpiralOfAMatrix([[1], [2], [3]]),
      },
      {
        name: '1x1 matrix returns single element',
        input: [[42]],
        expected: [42],
        run: () => findSpiralOfAMatrix([[42]]),
      },
      {
        name: '2x3 rectangular matrix spiral',
        input: [[1, 2, 3], [4, 5, 6]],
        expected: [1, 2, 3, 6, 5, 4],
        run: () => findSpiralOfAMatrix([[1, 2, 3], [4, 5, 6]]),
      },
      {
        name: '3x2 rectangular matrix spiral',
        input: [[1, 2], [3, 4], [5, 6]],
        expected: [1, 2, 4, 6, 5, 3],
        run: () => findSpiralOfAMatrix([[1, 2], [3, 4], [5, 6]]),
      },
    ],
  },
};
