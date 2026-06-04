---
description: Generate a Playwright UI E2E test for a feature by exploring the live site via Playwright MCP
argument-hint: <feature> (e.g.: login, cart, search, checkout)
---

You are the autotest-generation AI agent. Follow the instructions in `agent/README.md`.

Task: create a UI E2E test for the feature **$ARGUMENTS** on the site from `baseURL`
(`playwright.config.ts`).

Follow the algorithm strictly:

1. **Explore the live site via Playwright MCP** (`browser_navigate`,
   `browser_snapshot`, `browser_click`, `browser_type`). Do NOT guess selectors —
   capture the real DOM and take `data-test` attributes from there.
2. Walk the feature's main scenario by hand in the browser and note what results
   appear (text, badges, toasts, navigations).
3. Cover at least one **positive** and, where appropriate, one **negative** scenario.
4. Write the test to `tests/$ARGUMENTS.spec.ts` using the template from `agent/README.md`:
   - selectors only via `[data-test="..."]`,
   - `await page.goto('')` for the home page (baseURL is applied automatically),
   - meaningful `expect`s, no hardcoding of unstable prices/counts,
   - test names in the `What_Condition_Result` style.
5. Run `npx playwright test --project=chromium tests/$ARGUMENTS.spec.ts` and fix it
   until it is green. Show the run result.

If the Playwright MCP is unavailable (no `browser_*` tools) — report it and suggest
restarting Claude Code, confirming the server launch from `.mcp.json`.
