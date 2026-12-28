const Counter = require("./reporting/counter.cjs");

const Formatter = require("./reporting/formatter.cjs");

const Report = require("./reporting/report.cjs");

const counter = new Counter();
const formatter = new Formatter();
const report = new Report(counter, formatter);

// T1
const input1 = ["PASS", "FAIL"];
const expected1 = "Total: 2";
const actual1 = report.generate(input1);
console.log("T1", expected1, actual1, expected1 === actual1);

// T2
const input2 = [];
const expected2 = "Total: 0";
const actual2 = report.generate(input2)
console.log("T2", expected2, actual2, expected2 === actual2);

// T3
const input3 = ["PASS"];
const expected3 = "Total: 1";
const actual3 = report.generate(input3);
console.log("T3", expected3, actual3, expected3 === actual3);


class AlternativeFormatter {
    format(count) {
        return "Count=" + count;
    }
}

const alternativeFormatter = new AlternativeFormatter()
const newReporter = new Report(counter, alternativeFormatter);
// T4
const input4 = ["PASS", "FAIL"];
const expected4 = "Count=2";
const actual4 = newReporter.generate(input4)
console.log("T4", expected4, actual4, expected4 === actual4);