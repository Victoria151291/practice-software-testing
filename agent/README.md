# AI agent for autotest generation

This agent creates UI E2E autotests (Playwright) for the site from `baseURL`
(`playwright.config.ts` → `https://practicesoftwaretesting.com`).

The "agent" here is **Claude Code with the Playwright MCP** connected. It opens
the actual site in a browser on its own, explores it, sees the real selectors and
behavior, and writes `tests/*.spec.ts` files based on them.

---

## How to use

1. Connect the Playwright MCP once (see `.mcp.json` in the root) and restart
   Claude Code, confirming the server launch.
2. Give it a task: `/gen-test <feature>` (see `.claude/commands/gen-test.md`)
   or just ask in plain words: *"cover the cart with tests"*.
3. The agent explores the feature on the site and writes `tests/<feature>.spec.ts`.
4. The agent runs `npx playwright test --project=chromium <file>` and fixes it
   until the test passes against the site from `baseURL`.

---

## Agent algorithm (mandatory)

1. **Explore, don't guess.** Open the needed page via `browser_navigate` and take
   a `browser_snapshot`. Take selectors ONLY from the real DOM, not from memory.
2. **Selectors via `data-test`.** Always `page.locator('[data-test="..."]')`.
   Do not use CSS classes, text, or xpath when a `data-test` exists.
3. **Walk the scenario by hand** (via the MCP tools `browser_click`,
   `browser_type`, ...), make sure it actually works and observe what results
   appear (text, badges, toasts).
4. **Write the test** to `tests/<feature>.spec.ts` using the template below.
5. **Verify by running.** `npx playwright test --project=chromium <file>`.
   If it fails — open the report/trace, fix it, repeat. A test is considered
   done only when it is green against the live `baseURL`.
6. **No hardcoding of unstable data.** Prices/product counts change — verify
   structure and behavior, not specific values. For generating unique data
   (email on registration, etc.) use `@faker-js/faker`.

---

## Site map

| Page                | URL                 | Key `data-test`                                                  |
|---------------------|---------------------|------------------------------------------------------------------|
| Catalog (home)      | `/`                 | `product-{id}`, `product-name`, `product-price`, `search-query`, `search-submit`, `sort`, `no-results`, `search-term` |
| Product detail      | `/product/{id}`     | `product-name`, `unit-price`, `add-to-cart`, `add-to-favorites`, `increase-quantity`, `quantity` |
| Cart                | `/checkout`         | `product-title`, `product-quantity`, `line-price`, `cart-total`, `proceed-1` |
| Login               | `/auth/login`       | `email`, `password`, `login-submit`, `login-error`, `register-link` |
| Register            | `/auth/register`    | profile fields + `register-submit`                               |
| Navigation (header) | everywhere          | `nav-sign-in`, `nav-cart`, `cart-quantity`, `nav-menu`, `nav-my-account`, `nav-sign-out` |

## Test accounts

| Role  | E-mail                                | Password   |
|-------|---------------------------------------|------------|
| admin | admin@practicesoftwaretesting.com     | welcome01  |
| user  | customer@practicesoftwaretesting.com  | welcome01  |

## Useful behavior facts

- The home page (`/`) is the catalog itself: cards are `[data-test^="product-"]`.
- Clicking a card navigates to `/product/{id}`.
- Add to cart shows a toast (ngx-toastr) and increments the
  `[data-test="cart-quantity"]` badge in the header.
- Login with wrong credentials shows `[data-test="login-error"]`.

---

## Test template

```ts
import { test, expect } from '@playwright/test';

test.describe('<Feature>', () => {
  test('<scenario in What_Condition_Result style>', async ({ page }) => {
    await page.goto('');                       // baseURL is applied automatically
    // ... actions via [data-test="..."] ...
    await expect(page.locator('[data-test="..."]')).toBeVisible();
  });
});
```
