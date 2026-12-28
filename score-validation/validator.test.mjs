import { describe, test, expect } from "@jest/globals";
import { validateScore } from "./validator.mjs";
import { InvalidScoreError } from "./errors.mjs";

describe("Score validation", () => {

    test.each([
        [0, true],
        [50, true],
        [100, true]
    ])("should accept valid score %p", (input, expected) => {

        expect(validateScore(input)).toBe(expected);

    });

    test.each([
        -1,
        101,
        2.5,
        "50"
    ])("should reject invalid score %p", (input) => {

        expect(() => validateScore(input)).toThrow(InvalidScoreError);
        expect(() => validateScore(input)).toThrow("Invalid score");

    });

});