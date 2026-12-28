import { describe, test, expect } from "@jest/globals";
import { validateScore } from "./validator";
import { InvalidScoreError } from "./errors";

describe("Score validation", () => {
    const validCases: [number, boolean][] = [
        [0, true],
        [1, true],
        [99, true],
        [100, true],
    ];

    test.each(validCases)(
        "should accept valid score %p",
        (input: number, expected: boolean) => {
            expect(validateScore(input)).toBe(expected);
        }
    );

    const invalidCases: (number | string)[] = [-1, 101, 3.5, "46", "a"];

    test.each(invalidCases)(
        "should reject invalid score %p",
        (input: number | string) => {
            expect(() => validateScore(input)).toThrow(InvalidScoreError);
            expect(() => validateScore(input)).toThrow(/^Invalid score$/);
        }
    );
});