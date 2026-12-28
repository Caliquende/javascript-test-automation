class Report {
    constructor(counter, formatter) {
        this.counter = counter;
        this.formatter = formatter;
    }

    generate(results) {
        return this.formatter.format(this.counter.count(results));
    }
}

module.exports = Report;