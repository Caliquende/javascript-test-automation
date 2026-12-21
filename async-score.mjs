import { validateScore } from "./validator.mjs";

export async function validateScoreAsync(value) {
    return validateScore(value);
}