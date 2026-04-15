# Test Approach - MarsAir Search Flight

## 1. Objective

Provide reliable confidence that the MarsAir flight search journey works for key business rules:

- Search form and controls are present and usable.
- Valid schedules can be searched.
- Invalid schedules show the correct business message.
- Promo code behavior is validated for valid and invalid inputs.
- Key navigation and prominent content behavior are correct.

## 2. Scope

### In Scope

- End-to-end UI flows: Search flight to Search Result page
- Functional validation of:
  - Form fields and dropdown options
  - Search result status messages
  - Promo code message behavior
  - Logo navigation behavior
  - Hero text prominence checks

### Out of Scope (for current phase)

- Backend API contract testing
- Performance/load testing
- Security testing
- Localization/internationalization testing

## 3. Test Levels and Type

- Primary level: **UI End-to-End Testing** (Automation Test)
- Type: **Functional black-box testing**
- Coverage style:
  - Positive scenarios
  - Negative scenarios
  - Data-driven scenario expansion

## 4. Automation Strategy

- **Automation objective**
  - Use automation to provide fast feedback on high-risk, repetitive regression checks.
- **Current automation scope**
  - These include smoke/regression/critical flows for form visibility, schedule validation outcomes, promo code behavior, and navigation.
- **Manual scope**
  - Validation-focused checklist items not yet automated
- **Execution policy**
  - CI pipeline executes automated Playwright suite on each PR/main flow.
  - Mid-week Sanity: Automated cycles are scheduled twice a week to monitor the stability of the system.
  - Weekly Full Regression: A full automated test suite execution is triggered every Friday/weekend to validate all business requirements.
- **Reporting**
  - Automation results are reported in terminal output and Allure results/reports.
  - `global-setup.ts` clears `allure-results` at run start to avoid stale aggregation.
  - All data is created while executing automation test script will be removed after finishing
- **Maintenance rules**
  - Prefer stable locators and deterministic assertions.
  - Treat flaky tests as defects; either stabilize quickly or quarantine with owner and due date.
  - Keep tag-to-checklist mapping aligned for traceability.

## 5. Test Design Techniques

- **Equivalence Partitioning**
  - Searchable schedules
  - Non-searchable schedules
  - Valid vs invalid promo code behavior
- **Boundary-focused checks**
  - Date windows around the “next two years” rule
- **Data-driven testing**
  - Multiple datasets under one business test case for schedule and promo code validations
- **Risk-based prioritization**
  - High-risk flows prioritized as smoke/critical where applicable

## 6. Entry and Exit Criteria

### Entry Criteria

- Approved requirements/user stories and acceptance criteria are baselined for the test scope.
- Test cases are reviewed and available for both manual and automated execution.
- Test environment is deployed, reachable, and stable enough for execution.
- No blocking environment/application outage prevents test execution.

### Exit Criteria

- All in-scope smoke tests pass.
- No critical error are existing
- Test results published (console + Allure report).

## 7. Defect and Reporting Approach

- Defect Management: Issues are logged and tracked using project management tools (e.g., Jira, VersionOne).
- Automation Artifacts: The automation suite will generate Allure Reports supported by trace files and screenshots for every failure.
- Manual Deliverables: Test execution results are maintained in a separated results file/spreadsheet.
- Final Summary Report: We will produce a Final Test Summary Report (TSR) that synthesizes manual and automated metrics to confirm the "Go/No-Go" decision.
