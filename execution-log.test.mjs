import { ExecutionLog } from "./execution-log.mjs";
import { test, expect, describe, beforeEach, afterEach } from "@jest/globals";

describe("ExecutionLog", () => {
    let log;

    beforeEach(() => {
        log = new ExecutionLog();
    });

    afterEach(() => {
        log.clear();
    });

    test("records one entry", () => {
        log.record("1 PASS");
        expect(log.count()).toBe(1);
    });

    test("records two entries", () => {
        log.record("1 PASS");
        log.record("2 FAIL");
        expect(log.count()).toBe(2);
    });
});

