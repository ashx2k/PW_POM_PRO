# Enterprise Playwright JavaScript Framework

Production-grade, layered Playwright framework in **JavaScript only** for scalable QA automation in enterprise teams.

## 1) Architecture Diagram

```text
Test Layer (tests/*)
        ↓
Action Layer (actions/*)
        ↓
Page Layer (pages/*)
        ↓
Utility Layer (utils/*, reports/*, hooks/*)
        ↓
Constants Layer (constants/*)
```

### Layer Responsibilities
- **Tests**: only assertions and orchestration.
- **Actions**: business workflows (login, checkout, etc.).
- **Pages**: locators only.
- **Utilities**: logger, notifications, report and retention management.
- **Constants**: all static and environment-driven values centralized.

## 2) Execution Lifecycle
1. `playwrightGlobalSetup` creates runtime folders and boot logs.
2. Tests execute across browser matrix with retries and parallel workers.
3. Failed tests capture screenshots/videos/traces.
4. Allure results are generated.
5. `reportManager` uploads report to GitHub Pages repo and enforces retention.
6. Email summary is sent with execution statistics and report URL.
7. `playwrightGlobalTeardown` logs final execution details.

## 3) Node Initialization
```bash
npm init -y
npm install
npx playwright install --with-deps
```

## 4) Dependency Installation
```bash
npm ci
npx playwright install --with-deps
```

## 5) Environment Configuration
Set env variables before run:

```bash
export TEST_ENV=qa
export HEADLESS=true
export RETRY_COUNT=1
export WORKERS=3
export VIEWPORT=desktopStandard
export TEST_TAG=@regression
```

Supported environments are configured in `constants/frameworkConstants.js`:
- `dev`
- `qa`
- `prod`

## 6) GitHub Token Generation
1. Go to GitHub → Settings → Developer settings → Personal access tokens.
2. Create token with `repo` scope (or fine-grained equivalent).
3. Add token as CI secret: `REPORT_REPO_TOKEN`.
4. Add variables:
   - `GITHUB_REPORT_REPO` (example: `org/qa-automation-reports`)
   - `GITHUB_PAGES_BASE_URL` (example: `https://org.github.io/qa-automation-reports`)

## 7) Gmail App Password Setup
1. Enable 2-Step Verification in Gmail account.
2. Generate App Password in Google Account → Security.
3. Store as `EMAIL_APP_PASSWORD` secret.
4. Set sender in `EMAIL_SENDER` and recipients in `EMAIL_RECIPIENTS`.

## 8) Report Retention Logic
- Report folders are created in timestamp format.
- `reports/retentionManager.js` deletes report folders older than **60 days**.
- `index.html` in report repo always redirects to latest report.

## 9) CI/CD Flow (Beginner Friendly)
Workflow file: `.github/workflows/playwright.yml`
- Trigger on push to `main` and manual run.
- Installs Node and project dependencies.
- Installs Playwright browsers.
- Runs regression tests.
- Generates Allure report.
- Uploads artifacts for quick access in Actions.
- Publishes report + sends execution email.

## 10) Scaling Guide (Add New Module)
To add a new business module (example `checkout`):
1. Create `pages/checkout/CheckoutPage.js` (locators only).
2. Create `actions/checkout/CheckoutActions.js` (workflows).
3. Create `tests/regression/checkoutTest.spec.js` (assertions only).
4. Add constants/tags in `frameworkConstants.js`.
5. Reuse logger/report utilities without duplication.

## 11) Troubleshooting
- **No email sent**: check `EMAIL_APP_PASSWORD` and Gmail App Password validity.
- **Report not uploaded**: verify `GITHUB_TOKEN` and repo permissions.
- **Tag filtering not working**: ensure tests include tags in title and `TEST_TAG` format like `@regression`.
- **Browsers missing in CI/local**: run `npx playwright install --with-deps`.
- **Base URL issues**: verify `TEST_ENV` mapping in constants file.

## Common Commands
```bash
npm run test:regression
npm run test:smoke
npm run test:headed
npm run test:qa
npm run allure:generate
npm run allure:open
```
