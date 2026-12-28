import { describe, test, expect, jest } from "@jest/globals";
import { validateRemoteScore, type ScoreLoader } from "./remote-score";
import { InvalidScoreError } from "./errors";

describe("Remote score validation", () => {
    test("T1: resolves to true for a valid remote score", async () => {
        const loadScore = jest.fn<ScoreLoader>().mockResolvedValue(46);

        await expect(validateRemoteScore("TC-01", loadScore)).resolves.toBe(
            true
        );

        expect(loadScore).toHaveBeenCalledTimes(1);
        expect(loadScore).toHaveBeenCalledWith("TC-01");
    });

    test.each(["46", "a"])(
        "T2: rejects with InvalidScoreError for remote score %p",
        async (input) => {
            const loadScore = jest.fn<ScoreLoader>().mockResolvedValue(input);
            const resultPromise = validateRemoteScore("TC-02", loadScore);

            await expect(resultPromise).rejects.toBeInstanceOf(
                InvalidScoreError
            );

            await expect(resultPromise).rejects.toHaveProperty(
                "message",
                "Invalid score"
            );

            expect(loadScore).toHaveBeenCalledTimes(1);
            expect(loadScore).toHaveBeenCalledWith("TC-02");
        }
    );

    test("T3: propagates the exact error thrown by loadScore", async () => {
        const offlineError = new Error("Offline");
        const loadScore = jest
            .fn<ScoreLoader>()
            .mockRejectedValue(offlineError);

        await expect(validateRemoteScore("TC-03", loadScore)).rejects.toBe(
            offlineError
        );

        expect(loadScore).toHaveBeenCalledTimes(1);
        expect(loadScore).toHaveBeenCalledWith("TC-03");
    });
});