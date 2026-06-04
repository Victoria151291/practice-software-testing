# AI Agent for Playwright Test Generation

A demo project: **an AI agent that explores the site from `baseURL` on its own
and writes UI E2E tests** with Playwright.

The "agent" here is **Claude Code with the Playwright MCP** connected. It opens
the site in a real browser, captures the actual DOM, walks through the scenario
by hand, and — based on what it sees — generates `tests/*.spec.ts` files. It then
runs them itself and fixes them until they pass.

Tests run against the site defined by `baseURL` in `playwright.config.ts`
(**Practice Software Testing**, Sprint 5). No need to run the app locally.

---

## What's inside

```
agent/README.md              agent description and its mandatory algorithm
.claude/commands/gen-test.md  the /gen-test slash command
.claude/settings.local.json   enables the Playwright MCP
.mcp.json                     Playwright MCP connection
tests/                        generated tests (cart, login, products)
playwright.config.ts          config (baseURL, browsers)
```

---

## How to use

1. Install dependencies: `npm install`.
2. Connect the Playwright MCP once (see `.mcp.json`) and restart Claude Code,
   confirming the server launch.
3. Give the agent a task: `/gen-test <feature>` (e.g. `/gen-test login`) or just
   ask in plain words — *"cover the cart with tests"*.
4. The agent explores the feature on the site from `baseURL`, writes
   `tests/<feature>.spec.ts`, and runs it itself.

See the full agent algorithm in [`agent/README.md`](agent/README.md).

---

## Running tests

```bash
npx playwright test                       # all tests, all browsers
npx playwright test --project=chromium    # chromium only
npx playwright test tests/cart.spec.ts    # a single file
npx playwright show-report                # open the HTML report
```

---

## Test accounts

| Role  | E-mail                                | Password   |
|-------|---------------------------------------|------------|
| admin | admin@practicesoftwaretesting.com     | welcome01  |
| user  | customer@practicesoftwaretesting.com  | welcome01  |

---

The Practice Software Testing playground site is a project by
[testsmith-io](https://github.com/testsmith-io/practice-software-testing).
