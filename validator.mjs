import { InvalidScoreError } from "./errors.mjs";

export function validateScore(score) {
    if (score <= 100 && score >= 0 && Number.isInteger(score)) {
        return true;
    }
    else {
        throw new InvalidScoreError();
    }
}
