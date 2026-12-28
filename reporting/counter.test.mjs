import Counter from "./counter.cjs";
import Formatter from "./formatter.cjs"
import Reporter from "./report.cjs"
import { test, expect } from "@jest/globals"


const counter = new Counter();
const format = new Formatter();
const reporter = new Reporter(counter, format);
const results = ["a", "b", "can", 2, 5];

test('should count the number of results', () => {
    expect(counter.count(results)).toBe(5);
});

test('should format the results', () => {
    expect(format.format(5)).toBe("Total: 5");
});

test('should report the results', () => {
    expect(reporter.generate(results)).toBe("Total: 5");
});
