const { createDefaultPreset } = require("ts-jest");

module.exports = {
    ...createDefaultPreset(),
    testEnvironment: "node",
    testMatch: ["**/*.test.ts"]
};