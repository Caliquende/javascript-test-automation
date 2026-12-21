import { test, expect, describe, jest, afterEach } from "@jest/globals";
import Report from "./report.cjs";
import Counter from "./counter.cjs";
import Formatter from "./formatter.cjs";

describe("Report with Mocks", () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    test("uses mock counter and formatter dependencies", () => {

        const mockCounter = {
            count: jest.fn().mockReturnValue(7)
        };
        const mockFormatter = {
            format: jest.fn().mockReturnValue("MOCK REPORT")
        };

        const mockReporter = new Report(mockCounter, mockFormatter);

        const results = ["PASS", "FAIL"];
        const mockResult = mockReporter.generate(results);

        expect(mockResult).toBe("MOCK REPORT");

        expect(mockCounter.count).toHaveBeenCalledTimes(1);
        expect(mockCounter.count).toHaveBeenCalledWith(results);

        expect(mockFormatter.format).toHaveBeenCalledTimes(1);
        expect(mockFormatter.format).toHaveBeenCalledWith(7);

    });

    test("spies on real counter count method", () => {

        const counter = new Counter();
        const formatter = new Formatter();
        const report = new Report(counter, formatter);

        const countSpy = jest.spyOn(counter, "count");

        const results = ["PASS", "FAIL"];
        const actual = report.generate(results);

        expect(actual).toBe("Total: 2");

        expect(countSpy).toHaveBeenCalledTimes(1);
        expect(countSpy).toHaveBeenCalledWith(results);

    });

    test("overrides and restores real counter count method with spy", () => {

        const counter = new Counter();
        const formatter = new Formatter();
        const report = new Report(counter, formatter);

        const countSpy = jest.spyOn(counter, "count").mockReturnValue(9);

        const results = ["PASS", "FAIL"];
        const mockedActual = report.generate(results);

        expect(mockedActual).toBe("Total: 9");

        expect(countSpy).toHaveBeenCalledTimes(1);
        expect(countSpy).toHaveBeenCalledWith(results);

        countSpy.mockRestore();

        const restoredActual = report.generate(results);

        expect(restoredActual).toBe("Total: 2");

    });

});