import { validateScore } from "./validator";

export type ScoreLoader = (caseId: string) => Promise<unknown>;

export async function validateRemoteScore(
    caseId: string,
    loadScore: ScoreLoader
): Promise<boolean> {
    const score = await loadScore(caseId);
    return validateScore(score);
}