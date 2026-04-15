# MarsAir — End-to-end tests (Playwright)

Automated UI tests for the **MarsAir** flight search exercise (Thoughtworks recruiting). Tests run in the browser against a hosted MarsAir instance using [Playwright Test](https://playwright.dev/) and report results with the **line** reporter and **Allure**.

---

## What you need installed

| Requirement | Notes |
|-------------|--------|
| **Node.js** | Current LTS (e.g. 20.x or 22.x) |
| **Yarn** | Classic Yarn v1 (`yarn`); the repo includes a `yarn.lock` |
| **Git** | To clone the repository |

Optional but useful: **VS Code** with the official Playwright extension for debugging and running tests from the editor.

---

## First-time setup

### 1. Clone and install dependencies

```bash
git clone <repository-url>
cd <project-folder>
yarn install
```

### 2. Install Playwright browsers

Browsers are **not** bundled in `node_modules` by default. Install them once (or after upgrading `@playwright/test`):

```bash
yarn playwright install
```

For a Linux CI-style install (system dependencies + browsers):

```bash
yarn playwright install --with-deps
```

### 3. Configure environment (`.env.local`)

Playwright loads **`./.env.local`** from the project root (see `playwright.config.ts`). Create this file if it does not exist.

**Example** (adjust values for your machine and your MarsAir URL):

```env
# Base URL for the app (no trailing slash required for Playwright baseURL)
URL=https://marsair.recruiting.thoughtworks.net/YourName

# Run browsers without UI (false = headed, useful while debugging)
HEADLESS=true

# Retries for failed tests (CI often sets this via env)
RETRIES=0

# Timeouts (milliseconds)
ACTION_TIMEOUT=30000
NAVIGATION_TIMEOUT=30000
EXPECT_TIMEOUT=30000

# Trust self-signed or odd TLS in target env if needed
IGNORE_HTTP_ERRORS=true
```

**Important:** The custom fixtures open a path on top of `baseURL`. In `src/fixtures/index.ts`, the extended `page` fixture runs:

```ts
await page.goto('/NguyenThanhDuy');
```

Your real **`URL` in `.env.local`** should be the full MarsAir root you were given (often including your name segment). If your assigned path differs from `/NguyenThanhDuy`, update **either** the fixture `goto` path **or** encode the full path in `URL` so the first navigation lands on the correct search page. Keep **fixture**, **`URL`**, and what you type in the browser in sync.

---

## Repository layout

| Path | Purpose |
|------|---------|
| `playwright.config.ts` | Test discovery, timeouts, reporters, projects, `globalSetup` |
| `global-setup.ts` | Deletes `allure-results/` once before each full test run (fresh Allure data) |
| `src/tests/` | Spec files (`*.spec.ts`) |
| `src/fixtures/` | Extended `test` with page objects and default navigation |
| `src/pages/` | Page objects (`search-flight`, `search-result`) and locators |
| `src/share/` | Shared helpers (e.g. navigation wrapper) |
| `src/utils/` | Utilities (e.g. promo code helpers) |
| `scripts/playwright-project-tag.cjs` | Helper CLI: run tests by **project** + **grep tag** |
| `allure-results/` | Raw Allure output (generated; cleared at start of each run by `global-setup`) |
| `test-results/` | Playwright artifacts on failure (screenshots, traces, etc.) |

---

## Running tests

All commands below assume you are in the **project root** and have run `yarn install` and `yarn playwright install`.

### Default: Chromium only

```bash
yarn test
```

Equivalent to: `playwright test --project=chromium`.

### All configured projects

```bash
yarn test:all
```

Runs `playwright test` (currently only **chromium** is enabled in `playwright.config.ts`; Firefox/WebKit blocks are commented out).

### Filter by tag (`@smoke`, `@regression`, …)

```bash
yarn test:smoke
yarn test:regression
yarn test:critical
```

### Custom grep (partial script)

The `test:tag` script fixes the project to Chromium; you pass the pattern after `--`:

```bash
yarn test:tag -- '@smoke'
```

### Project + tag in one command (`test:pt`)

```bash
yarn test:pt chromium '@smoke'
yarn test:pt chromium '@regression'
```

Arguments:

1. **Playwright project name** (e.g. `chromium`, and later `firefox` / `webkit` if you uncomment them in config).
2. **Grep pattern** (usually a tag like `@smoke`). Quote patterns that start with `@` so the shell does not treat `@` specially.

### Single file or single test

```bash
yarn playwright test src/tests/flight/search-flight.spec.ts
yarn playwright test src/tests/flight/search-flight.spec.ts:6 --project=chromium
```

### List tests without executing

```bash
yarn playwright test --list
```

Note: listing may not run `globalSetup`; a full run always does.

---

## Reporters and reports

### Terminal (during the run)

- **`line`** — compact progress in the console (configured in `playwright.config.ts`).

### Allure

- During tests, **`allure-playwright`** writes JSON and attachments under **`allure-results/`**.
- **`global-setup.ts`** removes **`allure-results/`** at the **start** of each full run so you do not mix old and new results.

**Open the Allure report locally** (starts a small server and opens the browser; stop with `Ctrl+C`):

```bash
yarn report
```

This runs: `allure serve allure-results` using the **`allure-commandline`** devDependency.

**Generate static HTML only** (output folder `allure-report/`):

```bash
yarn report:generate
```

Open `allure-report/index.html` in a browser, or use `allure open allure-report` if you have the CLI on your PATH.

---

## Configuration reference (quick)

| Setting | Source | Typical meaning |
|---------|--------|------------------|
| `baseURL` | `playwright.config.ts` → `use.baseURL` | From `URL` in `.env.local` or default MarsAir host |
| `expect.timeout` | `EXPECT_TIMEOUT` or default `30000` | Timeout for `expect(locator)...` assertions |
| `actionTimeout` | `ACTION_TIMEOUT` | Timeout for actions like `click`, `fill` |
| `navigationTimeout` | `NAVIGATION_TIMEOUT` | Timeout for `goto` and navigations |
| `headless` | `HEADLESS=true` / `false` | Headless vs headed browser |
| `retries` | `RETRIES` | Number of retries for failed tests |
| `globalSetup` | `global-setup.ts` | Deletes `allure-results` before the run |

---

## CI (GitHub Actions)

The workflow in `.github/workflows/playwright.yml` checks out the repo, runs `yarn`, `yarn playwright install --with-deps`, and **`yarn playwright test`**.

If you add the Playwright **HTML** reporter and want the artifact to contain that report, align the upload path in the workflow with your `outputFolder` (the sample workflow references `playwright-report/`).

---

## Troubleshooting

| Symptom | What to check |
|---------|----------------|
| **No tests found** | `testDir` is `./src/tests` and files must match `*.spec.ts`. |
| **Wrong page / 404 on start** | `.env.local` `URL` and `page.goto(...)` in `src/fixtures/index.ts` must match your MarsAir path. |
| **Timeouts** | Increase `ACTION_TIMEOUT`, `NAVIGATION_TIMEOUT`, or `EXPECT_TIMEOUT` in `.env.local`. |
| **Browser not installed** | Run `yarn playwright install`. |
| **Allure report empty or stale** | Run a full test suite first; confirm `global-setup` ran (folder should repopulate after the run). |
| **Tag filter runs nothing** | Grep is case-sensitive; ensure tags in specs match (e.g. `@smoke`). |

