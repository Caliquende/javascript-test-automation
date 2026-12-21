import { describe, test, expect } from "@jest/globals";
import { validateScoreAsync } from "./async-score.mjs";
import { InvalidScoreError } from "./errors.mjs";


describe("Async Score Validation", () => {
    test("T1: resolves true for score 0", async () => {
        await expect(validateScoreAsync(0)).resolves.toBe(true);
    });

    test("T2: resolves true for score 100", () => {
        return expect(validateScoreAsync(100)).resolves.toBe(true);
    });

    test("T3: rejects with InvalidScoreError for score -1", async () => {
        const promise = validateScoreAsync(-1);
        await expect(promise).rejects.toThrow(InvalidScoreError);
        await expect(promise).rejects.toHaveProperty("message", "Invalid score");
    });

    test("T4: rejects with InvalidScoreError for string '50'", async () => {
        const promise = validateScoreAsync("50");
        await expect(promise).rejects.toThrow(InvalidScoreError);
        await expect(promise).rejects.toHaveProperty("message", "Invalid score");
    });

})