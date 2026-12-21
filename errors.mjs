export class InvalidScoreError extends Error {
    constructor(name, message) {
        super(name, message);
        this.name = "InvalidScoreError";
        this.message = "Invalid score";
    }
}