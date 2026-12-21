import Counter from "./counter.cjs";
import Formatter from "./formatter.cjs"
import Reporter from "./report.cjs"
import { test, expect, describe } from "@jest/globals"

describe("Reporters", () => {
    test("should report the results", () => {
        const counter = new Counter()
        const formatter = new Formatter()
        const reporter = new Reporter(counter, formatter)
        expect(reporter.generate([1, 2])).toBe("Total: 2")
    })
    test("should compare the results", () => {
        const counter = new Counter()
        const formatter = new Formatter()
        const reporter = new Reporter(counter, formatter)

        const actual = [reporter.generate([1, 2]), counter.count([1, 2])];

        const expected = ["Total: 2", 2];
        expect(actual).toEqual(expected);
    })




})

describe("Counters", () => {

    test.each([
        [[], 0],
        [[1], 1],
        [[1, 2, 3], 3]
    ])('should count the results', (input, expected) => {
        const counter = new Counter();
        expect(counter.count(input)).toBe(expected);
    });

})