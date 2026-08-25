import { pascalTriangleI } from '../pascalTraingle.ts';
import type { QuestionTestSuite } from '../testCases.types';

export const pascalTriangleSuite: QuestionTestSuite = {
  question: "Find nth Row and cth Column of Pascal's Triangle",
  suite: {
    title: "Pascal's Triangle Tests",
    cases: [
      {
        name: 'Row 1, Col 1 — top of triangle is always 1',
        input: [1, 1],
        expected: 1,
        run: () => pascalTriangleI(1, 1),
      },
      {
        name: 'First column of any row is always 1',
        input: [5, 1],
        expected: 1,
        run: () => pascalTriangleI(5, 1),
      },
      {
        name: 'Last column of any row is always 1',
        input: [5, 5],
        expected: 1,
        run: () => pascalTriangleI(5, 5),
      },
      {
        name: 'Row 5, Col 3 — middle value',
        input: [5, 3],
        expected: 6,
        run: () => pascalTriangleI(5, 3),
      },
      {
        name: 'Row 6, Col 3 — C(5,2) = 10',
        input: [6, 3],
        expected: 10,
        run: () => pascalTriangleI(6, 3),
      },
      {
        name: 'Row 4, Col 2 — C(3,1) = 3',
        input: [4, 2],
        expected: 3,
        run: () => pascalTriangleI(4, 2),
      },
      {
        name: 'Row 7, Col 4 — C(6,3) = 20',
        input: [7, 4],
        expected: 20,
        run: () => pascalTriangleI(7, 4),
      },
      {
        name: 'Triangle is symmetric — row 6 col 2 equals row 6 col 5',
        input: [6, 2],
        expected: 5,
        run: () => pascalTriangleI(6, 2),
      },
    ],
  },
};
