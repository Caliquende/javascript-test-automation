export class InvalidScoreError extends Error {
    constructor() {
        super("Invalid score");
        this.name = "InvalidScoreError";
    }
}