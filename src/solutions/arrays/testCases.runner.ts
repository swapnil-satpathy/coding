import type { TestCaseResult, TestSuite } from './testCases.types';

function isEqual(actual: unknown, expected: unknown): boolean {
  return JSON.stringify(actual) === JSON.stringify(expected);
}

export function executeTestSuite(suite: TestSuite | null): TestCaseResult[] {
  if (!suite) {
    return [];
  }

  return suite.cases.map((testCase) => {
    try {
      const actual = testCase.run();
      return {
        name: testCase.name,
        input: testCase.input,
        expected: testCase.expected,
        actual,
        passed: isEqual(actual, testCase.expected),
      };
    } catch (error) {
      return {
        name: testCase.name,
        input: testCase.input,
        expected: testCase.expected,
        actual: null,
        passed: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  });
}
