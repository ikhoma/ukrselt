# ADR-0008: PostHog замість Hotjar

**Status:** Accepted (Іван, 07.12.2026)
**Date:** 2026-12-07
**Deciders:** Іван

## Context
- Після переїзду ukrselt.com на Vercel (07.12.2026) Іван вирішив замінити Hotjar 5188670 на PostHog.
- Порівнювали PostHog і Mixpanel. Для сайту клініки потрібні веб-аналітика (джерела, сторінки, відмови), записи сесій і теплові карти, а не глибока продуктова аналітика.
- GTM-W46JLBGN лишається: через нього команда реклами рахує конверсії (GA4, Google Ads).

## Decision
- **PostHog, EU Cloud**, проєкт «Ukrselt» (id 182118) в організації Symvol.
- Підключення через `posthog-js` у коді сайту (не через GTM), щоб зміни в контейнері реклами його не зачепили. Тільки на домені ukrselt.com, як і GTM.
- Бібліотека вантажиться після `load` у вільний час браузера (`requestIdleCallback`), щоб не впливати на LCP.
- `person_profiles: 'identified_only'`: користувачів не ідентифікуємо, профілі не створюються.
- Записи сесій: усі поля форм замасковані (`maskAllInputs: true`), записи тільки з https://ukrselt.com. IP анонімізуються (налаштування проєкту).
- Теплові карти, autocapture, web vitals увімкнені в налаштуваннях проєкту PostHog.
- Подія `form_submit` з параметром `service` іде і в dataLayer (GTM), і в PostHog.
- Hotjar прибраний з коду. Акаунт і зібрані дані Hotjar не видаляємо (потрібні для кейс-стаді «до/після»).

## Таксономія подій (Іван, 07.12.2026)
Код: `src/scripts/track.ts`. Події тільки в PostHog, крім `form_submit` (ще й у dataLayer для GTM).

| Подія | Коли | Параметри |
|---|---|---|
| `booking_open` | відкрили вікно «Записатися» / «Замовити дзвінок» | `kind` (booking, callback), `source` (hero, floating, header, menu, price_search_empty або клас секції); на Контактах `area` = contacts_page |
| `form_start` | перший символ, введений людиною у форму запису (з 13.12; до того — перший фокус) | `service` |
| `form_submit` | заявка відправлена | `service` |
| `contact_click` | клік по телефону, Telegram, Viber, WhatsApp, пошті, Instagram, Facebook | `channel`, `target` (номер або адреса), `area` (header, footer, menu, клас секції) |
| `section_view` | блок головної перетнув середину екрана (раз за перегляд) | `section` (hero, services, showcase_team, team_phone, benefits, testimonials, booking) |

Глибину скролу (`$pageleave`), шляхи між сторінками (`$pageview`) і кліки (autocapture) PostHog збирає сам.

## Options Considered
| | PostHog (обрано) | Mixpanel |
|---|---|---|
| Веб-аналітика (джерела, сторінки, відмови, web vitals) | окремий дашборд | через звіти подій |
| Записи сесій / теплові карти | так / так | так / так |
| Безкоштовний ліміт | 1M подій, 5K записів на місяць | 1M подій, 10K записів на місяць |
| Хостинг у ЄС | так | так |

## Consequences
- Плюс ~110 КБ (gzip) JS після завантаження сторінки; рекордер PostHog довантажує сам.
- Історія Hotjar не переноситься; порівняння «до/після» робимо по скрінах Hotjar і даних PostHog з 07.12.2026.

## Risks
- Блокувальники реклами можуть блокувати `eu.i.posthog.com`; за потреби пізніше налаштувати проксі через Vercel rewrites.
