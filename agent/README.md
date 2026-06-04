# AI-агент генерации автотестов

Этот агент создаёт UI E2E автотесты (Playwright) для сайта из `baseURL`
(`playwright.config.ts` → `https://practicesoftwaretesting.com`, Sprint 5).

«Агент» здесь — это **Claude Code с подключённым Playwright MCP**. Он сам
открывает живой сайт в браузере, исследует его, видит реальные селекторы и
поведение, и на их основе пишет файлы `tests/*.spec.ts`.

---

## Как пользоваться

1. Один раз подключить Playwright MCP (см. `.mcp.json` в корне) и перезапустить
   Claude Code, подтвердив запуск сервера.
2. Дать задачу: `/gen-test <фича>` (см. `.claude/commands/gen-test.md`)
   или просто словами: *«покрой тестами корзину»*.
3. Агент исследует фичу на живом сайте и запишет `tests/<фича>.spec.ts`.
4. Агент прогоняет `npx playwright test --project=chromium <файл>` и чинит, пока
   тест не пройдёт против живого сайта.

---

## Алгоритм агента (обязательный)

1. **Исследовать, а не угадывать.** Открыть нужную страницу через
   `browser_navigate` и снять `browser_snapshot`. Селекторы брать ТОЛЬКО из
   реального DOM, а не из памяти.
2. **Селекторы — через `data-test`.** Всегда `page.locator('[data-test="..."]')`.
   Не использовать CSS-классы, тексты или xpath, если есть `data-test`.
3. **Пройти сценарий руками** (через MCP-инструменты `browser_click`,
   `browser_type`, ...), убедиться, что он реально работает и какие результаты
   появляются (тексты, бейджи, тосты).
4. **Записать тест** в `tests/<фича>.spec.ts` по шаблону ниже.
5. **Проверить запуском.** `npx playwright test --project=chromium <файл>`.
   Если падает — открыть отчёт/трейс, поправить, повторить. Тест считается
   готовым только когда он зелёный против живого `baseURL`.
6. **Без хардкода нестабильных данных.** Цены/количество товаров меняются —
   проверять структуру и поведение, а не конкретные значения. Для генерации
   уникальных данных (email при регистрации и т.п.) — `@faker-js/faker`.

---

## Карта сайта (Sprint 5)

| Страница            | URL                 | Ключевые `data-test`                                              |
|---------------------|---------------------|------------------------------------------------------------------|
| Каталог (главная)   | `/`                 | `product-{id}`, `product-name`, `product-price`, `search-query`, `search-submit`, `sort`, `no-results`, `search-term` |
| Карточка товара     | `/product/{id}`     | `product-name`, `unit-price`, `add-to-cart`, `add-to-favorites`, `increase-quantity`, `quantity` |
| Корзина             | `/checkout`         | `product-title`, `product-quantity`, `line-price`, `cart-total`, `proceed-1` |
| Логин               | `/auth/login`       | `email`, `password`, `login-submit`, `login-error`, `register-link` |
| Регистрация         | `/auth/register`    | поля профиля + `register-submit`                                  |
| Навигация (header)  | везде               | `nav-sign-in`, `nav-cart`, `cart-quantity`, `nav-menu`, `nav-my-account`, `nav-sign-out` |

## Тестовые аккаунты

| Роль   | E-mail                                | Пароль     |
|--------|---------------------------------------|------------|
| admin  | admin@practicesoftwaretesting.com     | welcome01  |
| user   | customer@practicesoftwaretesting.com  | welcome01  |

## Полезные факты о поведении

- Главная (`/`) — это и есть каталог: карточки `[data-test^="product-"]`.
- Клик по карточке ведёт на `/product/{id}`.
- Add to cart показывает toast (ngx-toastr) и увеличивает бейдж
  `[data-test="cart-quantity"]` в шапке.
- Логин с неверными данными показывает `[data-test="login-error"]`.

---

## Шаблон теста

```ts
import { test, expect } from '@playwright/test';

test.describe('<Фича>', () => {
  test('<сценарий в стиле What_Condition_Result>', async ({ page }) => {
    await page.goto('');                       // baseURL подставится сам
    // ... действия через [data-test="..."] ...
    await expect(page.locator('[data-test="..."]')).toBeVisible();
  });
});
```
