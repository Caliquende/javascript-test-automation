# JavaScript Test Automation

A software testing portfolio project demonstrating JavaScript and TypeScript unit testing, asynchronous validation, dependency isolation, risk-based test design, regression testing, defect analysis, and CI automation with Jest.

## Project Overview

The repository contains two independently installable test packages.

| Package | Purpose |
|---|---|
| JavaScript | Reporting, score validation, asynchronous validation, and execution logging. |
| TypeScript | Typed score validation and asynchronous dependency isolation, with separate static type checking. |

## Repository Structure

```text
javascript-test-automation/
├── .github/
│   └── workflows/
│       ├── jest.yml
│       └── typed-score.yml
├── reporting/
│   ├── counter.cjs
│   ├── counter.test.mjs
│   ├── formatter.cjs
│   ├── report.cjs
│   ├── report-matchers.test.mjs
│   └── report-mocks.test.mjs
├── score-validation/
│   ├── async-score.mjs
│   ├── async-score.test.mjs
│   ├── errors.mjs
│   ├── validator.mjs
│   ├── validator.test.mjs
│   └── validator-design.test.mjs
├── execution-log/
│   ├── execution-log.mjs
│   └── execution-log.test.mjs
├── typed-score/
│   ├── errors.ts
│   ├── validator.ts
│   ├── validator-design.test.ts
│   ├── remote-score.ts
│   ├── remote-score.test.ts
│   ├── final-test-plan.md
│   ├── jest.config.cjs
│   ├── tsconfig.json
│   ├── package.json
│   ├── package-lock.json
│   └── .gitignore
├── main.cjs
├── jest.config.cjs
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Product Modules

### Reporting

- **Counter:** Counts entries in an array.
- **Formatter:** Converts the count into a readable string.
- **Report:** Coordinates the counter and formatter dependencies.

### Score Validation

- **Validator:** Checks input type, integer validity, and the inclusive score range of 0–100.
- **Errors:** Defines the custom validation error.
- **Async Score:** Exposes asynchronous score validation.

### Execution Log

Provides functionality for recording, counting, and clearing entries.

### Typed Score

A TypeScript implementation of score validation with an asynchronous wrapper.

The wrapper receives an injected, typed score loader and validates its resolved value using the actual validator.

## Technologies and Prerequisites

- Git
- Node.js 24
- npm
- JavaScript (CommonJS and ES Modules)
- TypeScript 5.9.3
- Jest 30.5.2
- ts-jest 29.4.15
- GitHub Actions

Both test packages maintain independent manifests, lockfiles, and Jest configurations.

Verified local environment:

- Node.js v24.15.0
- npm 11.12.1

The verified main CI runs used Node.js v24.24.0.

## Installation

```powershell
git clone https://github.com/Caliquende/javascript-test-automation.git
Set-Location .\javascript-test-automation
npm ci
```

To reproduce the documented final implementation revision:

```powershell
git switch --detach 4de531dcb4032433ce7acfb8f86e07cb7ecf2e01
npm ci
```

Run these commands only after the preceding command succeeds.

`npm ci` installs dependencies using the package lockfile without updating it. Installation fails if the manifest and lockfile are inconsistent.

Runtime versions and platform-specific behavior must also be considered for reproducibility.

## Test Execution

### Full JavaScript Regression

Run from the repository root:

```powershell
npm test -- --runInBand --verbose
```

Expected scope: 7 test suites, 32 tests.

The root Jest configuration excludes the independent `typed-score` package.

### Reporting Tests

```powershell
npm test -- --runInBand --verbose reporting/
```

Expected scope: 3 test suites, 11 tests.

### Score Validation Tests

```powershell
npm test -- --runInBand --verbose score-validation/
```

Expected scope: 3 test suites, 19 tests.

### Execution Log Tests

```powershell
npm test -- --runInBand --verbose execution-log/
```

Expected scope: 1 test suite, 2 tests.

### Reporting Demonstration

```powershell
node main.cjs
```

Expected result: all four demonstrated comparisons return `true`.

### TypeScript Regression

Run from the repository root:

```powershell
Set-Location .\typed-score
npm ci
npm run typecheck
npm test -- --runInBand --verbose
```

Expected scope: 2 test suites, 13 tests.

Static type checking is performed using `tsc --noEmit`. A successful type check does not replace runtime verification.

### Optional JSON Test Report

From `typed-score/`:

```powershell
New-Item -ItemType Directory -Path coverage -Force | Out-Null

npm test -- --runInBand --verbose --json --outputFile=coverage/jest-results.json
```

This generates a Jest test result report, not a code coverage measurement.

## Test Scope

### JavaScript

| Module Group | Test Suites | Test Cases |
|---|---:|---:|
| Reporting | 3 | 11 |
| Score Validation | 3 | 19 |
| Execution Log | 1 | 2 |
| **Total** | **7** | **32** |

Verified behaviors include:

- Element counting and report formatting.
- Dependency injection.
- Mock-based dependency isolation.
- Jest spies and restoration.
- Valid and invalid score validation.
- Boundary value analysis.
- Asynchronous resolution and rejection.
- Execution log recording and counting.

The repository's execution log tests use `clear()` during cleanup but do not independently assert its behavior.

### TypeScript

| Test Suite | Scenarios | Test Cases |
|---|---|---:|
| `validator-design.test.ts` | Valid integers: 0, 1, 99, 100. Invalid inputs: -1, 101, 3.5, "46", "a". | 9 |
| `remote-score.test.ts` | Valid resolved score, two invalid resolved strings, original loader rejection. | 4 |
| **Total** | | **13** |

The validator accepts only integer number values between 0 and 100, inclusive.

Invalid values are rejected without coercion using `InvalidScoreError` and the specified message `Invalid score`.

The remote-score wrapper invokes its loader exactly once with the supplied case ID, validates the resolved value, and propagates loader rejection without replacing the original error object.

Typed mocks isolate the loader. Both the wrapper and validator execute actual product code.

## Test Design and Risk Analysis

The project applies:

- Equivalence partitioning.
- Boundary value analysis.
- Negative testing.
- Risk-based test prioritization.
- Parameterized testing.
- Behavior verification.
- Dependency interaction verification.
- Defect analysis.
- Regression testing.

The detailed requirements, risk register, test matrix, and execution results are documented in the [Final Test Plan](typed-score/final-test-plan.md).

## CI and Reporting

Two independent GitHub Actions workflows are triggered by push and pull request events.

| Workflow | Execution Flow |
|---|---|
| [Jest CI](.github/workflows/jest.yml) | Checkout → Node.js setup → npm ci → Jest |
| [Typed Score CI](.github/workflows/typed-score.yml) | Checkout → Node.js setup → npm ci → Typecheck → Prepare report directory → Jest → Conditional artifact upload |

The TypeScript workflow produces a JSON test report.

- Artifact name: `typed-score-jest-report`
- Report path: `typed-score/coverage/jest-results.json`
- Artifact retention: 7 days

The upload step executes when the workflow has not been cancelled and the Jest step has completed with either success or failure.

Successful artifact upload does not override a failed Jest step or job.

## Verified Results and Evidence

### Final Main Regression

Reference implementation commit:

[`4de531d`](https://github.com/Caliquende/javascript-test-automation/commit/4de531dcb4032433ce7acfb8f86e07cb7ecf2e01)

| Package | Suites | Total | Passed | Failed | Skipped |
|---|---:|---:|---:|---:|---:|
| JavaScript | 7 | 32 | 32 | 0 | 0 |
| TypeScript | 2 | 13 | 13 | 0 | 0 |
| **Total** | **9** | **45** | **45** | **0** | **0** |

- Typecheck: PASS
- JavaScript CI: PASS
- TypeScript CI: PASS
- Artifact upload: PASS

### Main CI Evidence

| Evidence | Reference |
|---|---|
| Pull request and merge | [PR #1](https://github.com/Caliquende/javascript-test-automation/pull/1) |
| JavaScript CI | [Run 52381746312](https://github.com/Caliquende/javascript-test-automation/actions/runs/52381746312) |
| TypeScript CI | [Run 52381746511](https://github.com/Caliquende/javascript-test-automation/actions/runs/52381746511) |
| TypeScript JSON report artifact | [Artifact 18085777469](https://github.com/Caliquende/javascript-test-automation/actions/runs/52381746511/artifacts/18085777469) |

### Feature Branch Verification

Branch: `ci/typed-score-artifacts`

Commit:

[`67810fd`](https://github.com/Caliquende/javascript-test-automation/commit/67810fdcb2003dba4c1dd091bcfe1d51322c188e)

| Package | Result | CI Evidence |
|---|---|---|
| JavaScript | 32/32 PASS | [Run 52381406535](https://github.com/Caliquende/javascript-test-automation/actions/runs/52381406535) |
| TypeScript | 13/13 PASS | [Run 52381405973](https://github.com/Caliquende/javascript-test-automation/actions/runs/52381405973) |

Typecheck and artifact upload also passed.

[Feature branch artifact 18085717394](https://github.com/Caliquende/javascript-test-automation/actions/runs/52381405973/artifacts/18085717394)

The feature commit reorganized 14 JavaScript files without changing their contents, updated the required module references, strengthened TypeScript regression tests, and added the final test plan.

## Historical CI Failure and Recovery

A controlled assertion failure was introduced to demonstrate CI diagnosis and artifact preservation.

| Scenario | Commit | Total | Passed | Failed | CI Result |
|---|---|---:|---:|---:|---|
| Deliberate assertion failure | `9f54fc3` | 11 | 10 | 1 | Failure |
| Corrected expectation | `0b1d355` | 11 | 11 | 0 | Success |
| JavaScript regression | `0b1d355` | 32 | 32 | 0 | Success |

### Historical Evidence

| Evidence | Reference |
|---|---|
| Controlled failure | [Run 51681237045](https://github.com/Caliquende/javascript-test-automation/actions/runs/51681237045) |
| Corrected TypeScript run | [Run 51681970492](https://github.com/Caliquende/javascript-test-automation/actions/runs/51681970492) |
| JavaScript regression | [Run 51681970479](https://github.com/Caliquende/javascript-test-automation/actions/runs/51681970479) |
| Failure report artifact | [17805893767](https://github.com/Caliquende/javascript-test-automation/actions/runs/51681237045/artifacts/17805893767) |
| Success report artifact | [17807706309](https://github.com/Caliquende/javascript-test-automation/actions/runs/51681970492/artifacts/17807706309) |

The controlled failure changed a valid score's expected result from `true` to `false`.

Typecheck passed, Jest failed, and the JSON report was successfully uploaded. The subsequent commit restored the correct expectation and produced a successful new CI run.

Historical artifact downloads are subject to retention periods and access permissions.

## Historical Local Regression and Defect Analysis

The original TypeScript baseline contained 11 test cases.

Two invalid string cases were subsequently added, increasing the test scope to 13 cases.

The synchronous error message assertion was also strengthened from string containment:

```typescript
expect(() => validateScore(input)).toThrow("Invalid score");
```

To an anchored regular expression:

```typescript
expect(() => validateScore(input)).toThrow(/^Invalid score$/);
```

This improvement detected a controlled product defect that produced `Invalid score: 101` instead of the required message.

After correcting the defect, the targeted test and the full 13-case regression suite passed locally.

This historical local execution is separate from the earlier 11-case CI results.

The improved test suite was subsequently included in the verified feature and main commits.

## Limitations

- Remote-score tests isolate the external loader. Actual network, API, or external service integration is not verified.
- Passing selected test cases does not establish exhaustive input coverage.
- No code coverage percentage is claimed.
- No UI, performance, or security test result is claimed.
- CI evidence belongs to its specific commit and Run ID.
- The documented main results refer to the verified implementation commit, not to subsequent documentation-only changes.
- New product or test changes require their own regression evidence.