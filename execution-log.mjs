export class ExecutionLog {
    constructor() {
        this.entries = [];
    }

    record(value) {
        this.entries.push(value);
    }

    count() {
        return this.entries.length;
    }

    clear() {
        this.entries.length = 0;
    }
}