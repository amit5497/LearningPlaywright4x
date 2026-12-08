# Learning Playwright 4x

Beginner-friendly Playwright examples written in TypeScript. The project
introduces browser, browser context, and page concepts, then shows the
difference between Playwright Test and using Playwright's browser APIs
directly.

## What you will learn

- How a browser, browser context, and page relate to each other.
- How Playwright Test provides a ready-to-use `page` fixture.
- How to assert page state with Playwright's web-first assertions.
- How to isolate multiple users in separate browser contexts.
- How to launch and clean up Playwright resources manually.

## Prerequisites and setup

- Node.js 20 or later (`@playwright/test` in this project requires Node 20+).
- npm.

Check your installed versions:

```powershell
node --version
npm --version
```

Clone this repository and install its dependencies and Chromium:

```powershell
git clone https://github.com/amit5497/LearningPlaywright4x.git
Set-Location LearningPlaywright4x
npm install
npx playwright install chromium
```

### If PowerShell blocks npm or npx

On Windows, PowerShell can resolve `npm` or `npx` to a `.ps1` wrapper that is
blocked by the current execution policy. You can use the `.cmd` wrappers
without changing that policy:

```powershell
npm.cmd install
npx.cmd playwright install chromium
```

Alternatively, to allow locally installed scripts for your Windows user, run
this in PowerShell and accept the confirmation prompt:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

Then reopen PowerShell and verify with:

```powershell
Get-ExecutionPolicy
npm --version
```

`RemoteSigned` allows local scripts and requires downloaded scripts to be
signed. An organization-managed policy can override this setting; use the
`.cmd` wrappers or ask your administrator if it does.

## Project structure

```text
LearningPlaywright4x/
├── .github/
│   └── workflows/
│       └── playwright.yml       # Runs the Playwright test suite in GitHub Actions
├── tests/
│   ├── 01_Playwright_Basic/     # Basic tests and navigation examples
│   ├── 02_Test_Annotations/     # Test annotations and grouping examples
│   ├── 03_Playwright_Codegen/   # Tests created with Playwright Codegen
│   ├── 04_BCP_Browser_BrowserContext_Page/ # Browser, context, and page examples
│   └── 05_Locator_Commands/     # Locator examples and application projects
│       └── Project_Katalon_Make_Appointment.spec.ts # Katalon appointment form
├── playwright.config.ts         # Test runner configuration
├── package.json                 # Project dependencies
└── package-lock.json            # Locked dependency versions
```

## Core concept: Browser -> BrowserContext -> Page

Think of a browser as the application process, a browser context as an
isolated user session, and a page as a tab in that session:

```mermaid
flowchart TD
    B["Browser<br/>Chromium process"] --> C1["BrowserContext<br/>User A: own cookies and storage"]
    B --> C2["BrowserContext<br/>User B: separate cookies and storage"]
    C1 --> P1["Page / tab"]
    C1 --> P2["Another page / tab"]
    C2 --> P3["Page / tab"]
```

- **Browser**: the launched Chromium, Firefox, or WebKit process.
- **BrowserContext**: an isolated session with its own cookies, local
  storage, and session state. Contexts are useful for representing separate
  users without launching a separate browser for each one.
- **Page**: a single tab inside a context. Browser interactions such as
  `goto`, `click`, and `fill` happen on a page.

### Who creates and closes these objects?

Playwright Test manages the browser, context, and page fixtures for each test.
When using Playwright as a library, your code creates and closes them:

```mermaid
flowchart LR
    subgraph Runner["Playwright Test"]
        T["test callback"] --> F["page fixture"]
        F --> A["Use page and make assertions"]
        A --> X["Runner cleans up fixtures"]
    end
    subgraph Library["Plain Playwright library"]
        L1["chromium.launch()"] --> L2["browser.newContext()"]
        L2 --> L3["context.newPage()"]
        L3 --> L4["Use page"]
        L4 --> L5["Close page, context, browser"]
    end
```

## Examples

### 1. First test and page-title assertion

File: [tests/01_example.spec.ts](tests/01_example.spec.ts)

This test navigates to Playwright's website and checks that its title contains
the word `Playwright`. The `page` parameter is a fixture supplied by the test
runner; no browser launch or cleanup code is needed.

```ts
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});
```

`toHaveTitle()` is a web-first assertion: it retries while the page updates,
until the title matches or the assertion times out.

Run this test in PowerShell:

```powershell
npx.cmd playwright test tests/01_example.spec.ts
```

### 2. Multiple users with separate browser contexts

File: [tests/02_multiple_context.ts](tests/02_multiple_context.ts)

This standalone example launches one visible Chromium browser, then creates
two independent contexts to represent an admin and a viewer. Each context
opens the VWO login page in its own page. Closing a context also closes its
pages; the example then closes the browser.

```mermaid
flowchart TD
    B["One Chromium browser"] --> A["Admin context"]
    B --> V["Viewer context"]
    A --> AP["Admin page<br/>VWO login"]
    V --> VP["Viewer page<br/>VWO login"]
```

Separate contexts keep user state isolated, so cookies or storage from one
user are not shared with the other.

This file is a standalone `.ts` script, not a Playwright Test spec; the
`playwright test` command does not execute it.

### 3. Plain Playwright and manual lifecycle

File: [tests/03_normal_pw.ts](tests/03_normal_pw.ts)

This standalone example uses the Playwright browser APIs directly. It
launches Chromium, creates a context and page, visits `example.com`, prints
the title, and closes resources in reverse order:

```text
Launch browser
    -> Create context
        -> Create page
            -> Navigate and read title
        -> Close page
    -> Close context
-> Close browser
```

The expected title printed by the example is `Example Domain`. This example
demonstrates the manual resource lifecycle; unlike a Playwright Test spec, it
does not receive fixtures, test reporting, or automatic assertions from the
test runner.

This file is a standalone `.ts` script, not a Playwright Test spec; the
`playwright test` command does not execute it.

### 4. Navigate to The Testing Academy

File: [tests/04_tta-verify.spec.ts](tests/04_tta-verify.spec.ts)

This minimal Playwright Test example uses the runner-provided `page` fixture
to navigate to `https://sdet.live`. It currently has no explicit `expect`
assertion; the test passes when navigation completes without an error.

Run it in headed mode to see the browser:

```powershell
npx.cmd playwright test tests/04_tta-verify.spec.ts --headed
```

## Playwright Test versus Playwright library

| Topic | Playwright Test | Plain Playwright library |
|---|---|---|
| Examples here | `01_example.spec.ts`, `04_tta-verify.spec.ts` | `02_multiple_context.ts`, `03_normal_pw.ts` |
| Browser, context, and page | Test runner provides fixtures | Your code creates them |
| Cleanup | Managed by the runner | Your code closes resources |
| Assertions | `expect` and web-first assertions | Add your own assertion logic |
| Test reports and retries | Supported by the runner | Not provided automatically |
| How this repo runs it | `npx.cmd playwright test` | Standalone `.ts` examples are not run by the test command |

By default, the Playwright Test runner discovers test files with names such
as `*.spec.ts` or `*.test.ts`. The two plain-library files above are
intentionally not discovered as tests.

## Configuration highlights

See [playwright.config.ts](playwright.config.ts):

- `testDir: './tests'` tells the runner where to find tests.
- `fullyParallel: true` allows test files to run in parallel.
- `forbidOnly` prevents accidental focused tests in CI.
- `retries` is set to two in CI and zero locally.
- `workers` is limited to one in CI.
- `reporter: 'html'` creates an HTML report.
- `trace: 'on-first-retry'` records a trace when a test is retried.
- The Chromium project is enabled; Firefox, WebKit, mobile, and branded
  browser examples are present but commented out.

## Useful commands

Run all discovered tests:

```powershell
npx.cmd playwright test
```

Run one test file, show the browser, open the interactive runner, or launch
the HTML report:

```powershell
npm.cmd test -- tests/05_Locator_Commands/Project_Katalon_Make_Appointment.spec.ts
npm.cmd test -- tests/05_Locator_Commands/11_Project_VWO.spec.ts
npx.cmd playwright test tests/01_example.spec.ts
npx.cmd playwright test --headed
npx.cmd playwright test --ui
npx.cmd playwright show-report
```

The Katalon appointment test reads the demo credentials from the login page,
signs in, and verifies that the **Make Appointment** page is shown. Playwright
`.spec.ts` tests must be run through Playwright Test, not directly with
`ts-node` or VS Code's **Run Code** command.

The test runner discovers `.spec.ts` files under `tests`. It does not execute
standalone `.ts` examples.

## Continuous integration

The workflow at
[.github/workflows/playwright.yml](.github/workflows/playwright.yml) runs on
pushes and pull requests targeting `main` or `master`. It installs
dependencies and browsers, runs `npx playwright test` on Ubuntu, and uploads
the HTML report as a workflow artifact.
