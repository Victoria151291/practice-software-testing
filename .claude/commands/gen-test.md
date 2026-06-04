---
description: Сгенерировать Playwright UI E2E тест для фичи, исследовав живой сайт через Playwright MCP
argument-hint: <фича> (например: login, cart, search, checkout)
---

Ты — AI-агент генерации автотестов. Следуй инструкциям в `agent/README.md`.

Задача: создать UI E2E автотест для фичи **$ARGUMENTS** на сайте из `baseURL`
(`playwright.config.ts`).

Действуй строго по алгоритму:

1. **Исследуй живой сайт через Playwright MCP** (`browser_navigate`,
   `browser_snapshot`, `browser_click`, `browser_type`). НЕ угадывай селекторы —
   снимай реальный DOM и бери `data-test` атрибуты оттуда.
2. Пройди основной сценарий фичи руками через браузер и заметь, какие результаты
   появляются (тексты, бейджи, тосты, переходы).
3. Покрой минимум один **позитивный** и, где уместно, один **негативный** сценарий.
4. Запиши тест в `tests/$ARGUMENTS.spec.ts` по шаблону из `agent/README.md`:
   - селекторы только через `[data-test="..."]`,
   - `await page.goto('')` для главной (baseURL подставится),
   - осмысленные `expect`, без хардкода нестабильных цен/количеств,
   - имена тестов в стиле `What_Condition_Result`.
5. Прогони `npx playwright test --project=chromium tests/$ARGUMENTS.spec.ts` и
   чини, пока не станет зелёным. Покажи результат прогона.

Если Playwright MCP недоступен (нет инструментов `browser_*`) — сообщи об этом и
предложи перезапустить Claude Code, подтвердив запуск сервера из `.mcp.json`.
