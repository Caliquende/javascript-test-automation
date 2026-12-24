import { InvalidScoreError } from "./errors";

export function validateScore(score: unknown): boolean {
    if (
        typeof score !== "number" ||
        !Number.isInteger(score) ||
        score < 0 ||
        score > 100
    ) {
        throw new InvalidScoreError();
    }

    return true;
}