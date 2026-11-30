# LearningPlaywright4x

A Playwright learning project using `@playwright/test` and TypeScript.

## Prerequisites

- Node.js (the project was set up with Node.js `v22.14.0`)
- npm (the project was set up with npm `11.2.0`)

Check the installed versions:

```powershell
node --version
npm --version
```

## Install

From the project directory, install the dependencies and Chromium browser:

```powershell
npm install
npx playwright install chromium
```

If PowerShell blocks `npm.ps1` with an execution-policy error, either use
`npm.cmd` in place of `npm`, or allow locally installed scripts for your
Windows user:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

Then reopen PowerShell and verify with `Get-ExecutionPolicy` and
`npm --version`. `RemoteSigned` allows local scripts and requires downloaded
scripts to be signed. An organization-managed policy may override this
setting; use the Windows command wrappers or contact your administrator if it
does. In PowerShell, `npm.cmd` and `npx.cmd` avoid the blocked `.ps1` wrappers;
for example:

```powershell
npm.cmd install
npx.cmd playwright install chromium
```

## Examples covered

- [`tests/01_example.spec.ts`](tests/01_example.spec.ts) — navigate to
  Playwright's website and assert that the page title contains `Playwright`
  using `expect`.
- [`tests/02_multiple_context.ts`](tests/02_multiple_context.ts) — launch
  Chromium, create a browser context and page, visit `example.com`, print the
  page title, then close the page, context, and browser.
- [`tests/03_normal_pw.spec.ts`](tests/03_normal_pw.spec.ts) — create separate
  admin and viewer browser contexts, visit the VWO login page in each, and
  close both contexts and the browser.
- [`tests/04_tta-verify.spec.ts`](tests/04_tta-verify.spec.ts) — use the
  Playwright Test `page` fixture to visit TheTestingAcademy (`sdet.live`).

## Run tests

Run the current test in headed mode:

```powershell
npx.cmd playwright test tests/04_tta-verify.spec.ts --headed
```

The `test` subcommand is required to invoke Playwright's test runner. To run
all tests, omit the file path:

```powershell
npx.cmd playwright test
```

The test in `tests/04_tta-verify.spec.ts` opens `https://sdet.live` in the
Chromium project configured in `playwright.config.ts`.
