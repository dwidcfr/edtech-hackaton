# Кабинет родителя — analysis

> Статус: **демо-фронтенд** (Vite + React). Данные частично подключены через mock API (`web/src/api/parentApi.ts` → `web/src/mocks/data.ts`). Бэкенда нет. Документ описывает **что уже есть в UI**, **откуда брать данные в проде** и **как считать метрики**. Будет уточняться при интеграции с API.

**Маршрут:** `/parent`  
**Layout:** `ParentLayout` → `ShellLayout`  
**Контекст:** `ChildProvider` — фильтр «Все дети / конкретный ребёнок» (без сохранения в URL)

---

## 1. Обзор модулей

| Маршрут | Страница | Назначение |
|---------|----------|------------|
| `/parent` | DashboardPage | Сводка по семье: дети, глобальные метрики, последние уведомления |
| `/parent/children/:childId` | ChildDetailPage | Детальная карточка ребёнка: оценки, курсы, контакты |
| `/parent/schedule` | SchedulePage | Расписание и журнал посещаемости выбранного ребёнка |
| `/parent/notifications` | NotificationsPage | Все уведомления |
| `/parent/finance` | FinancePage | Баланс, задолженность, история платежей |
| `/parent/activity` | ActivityPage | Лента активности, рейтинг в группах, ачивки родителя |
| `/parent/centers` | CentersPage | Публичный рейтинг учебных центров |
| `/parent/feedback` | FeedbackPage | Опросы и свободный отзыв |
| `/parent/settings` | SettingsPage | Язык, дети, приватность и уведомления |

**Topbar:** `ChildSwitcher` — переключатель ребёнка (влияет на дашборд, уведомления; расписание/активность по умолчанию берут первого ребёнка).

---

## 2. Источники данных (текущее vs целевое)

### Сейчас (mock)

| Функция API | Файл | Задержка | Используется на страницах |
|-------------|------|----------|---------------------------|
| `fetchDashboard()` | `parentApi.ts` | 400 ms | Dashboard, Schedule, Notifications, Activity, Settings |
| `fetchChildDetail(id)` | `parentApi.ts` | 400 ms | ChildDetail, Schedule, Activity |
| `fetchFinance()` | `parentApi.ts` | 400 ms | Finance |
| `fetchParentAchievements()` | `parentApi.ts` | 400 ms | Activity |
| `fetchCenters()` | `parentApi.ts` | 400 ms | Centers |
| `fetchSurveys()` | `parentApi.ts` | 400 ms | Feedback |
| `fetchPrivacySettings()` | `parentApi.ts` | 400 ms | Settings |

React Query keys: `['dashboard']`, `['child', childId]`, `['finance']`, `['parent-achievements']`, `['centers']`, `['surveys']`, `['privacy']`.

### Целевое (REST API)

| Домен | Эндпоинты (черновик) |
|-------|----------------------|
| Профиль родителя | `GET /parent/profile`, `PATCH /parent/settings` |
| Дашборд | `GET /parent/dashboard` |
| Ребёнок | `GET /parent/children/:id` |
| Расписание | `GET /parent/children/:id/schedule` |
| Посещаемость | `GET /parent/children/:id/attendance` |
| События | `GET /parent/children/:id/upcoming` |
| Уведомления | `GET /parent/notifications`, `PATCH /notifications/:id/read` |
| Финансы | `GET /parent/finance` |
| Активность | `GET /parent/children/:id/activity`, `GET /parent/achievements` |
| Центры | `GET /centers/ratings?city=&subject=` |
| Опросы | `GET /parent/surveys`, `POST /parent/surveys/:id/responses` |
| Отзывы | `POST /parent/reviews` |
| Приватность | `GET/PATCH /parent/settings/privacy` |

---

## 3. Модель данных

Типы: `web/src/types/index.ts`.

### Ключевые сущности

**ParentProfile** — id, name, email, achievementsCount, language.

**ChildSummary** — id, name, age, enrollments[], aggregated (StudentMetrics), trend.

**StudentMetrics** — score, attendance (%), gradesAvg (1–5), activity (%), lastUpdated.

**Enrollment** — centerId, centerName, groupName, subjects[], metrics, trend, groupRank, groupSize.

**NotificationItem** — type (grade | absence | achievement | payment | event | message), title, body, childId, read, createdAt.

**GlobalStats** — childrenCount, centersCount, avgScore, avgAttendance, avgActivity, unreadNotifications.

---

## 4. Расчёты и формулы

### 4.1 Скор студента (по ТЗ §6.2)

Скор — агрегат трёх компонентов:

| Компонент | Как считать |
|-----------|-------------|
| **Посещаемость** | `(присутствовал + опоздание_уваж.) / всего_занятий × 100` за период |
| **Оценки** | Средний балл за период (шкала 1–5) |
| **Активность** | % участия в опросах, заданиях, материалах курса |

**Целевая формула скора (0–100):** веса задаются на уровне платформы/центра, например:

```
score = w1 × attendance + w2 × (gradesAvg / 5 × 100) + w3 × activity
```

где `w1 + w2 + w3 = 1`. Конкретные веса — в настройках центра (пока не реализованы, в mock захардкожены числа).

### 4.2 Агрегат по нескольким центрам (ребёнок в 2+ центрах)

**Сейчас в mock:** `aggregated` задан вручную (не вычисляется из enrollments).

**Целевое:** средневзвешенное по числу занятий или по enrollment:

```
aggregated.score = avg(enrollment.metrics.score)  // или weighted by sessions count
aggregated.attendance = weighted_avg(attendance)
aggregated.gradesAvg = weighted_avg(gradesAvg)
aggregated.activity = weighted_avg(activity)
```

**Trend (`up` | `down` | `stable`):** сравнение скора текущего месяца с предыдущим (порог ±3 балла).

### 4.3 Глобальная статистика семьи (GlobalStatsRow)

| Поле | Целевой расчёт |
|------|----------------|
| avgScore | `mean(child.aggregated.score)` по всем детям |
| avgAttendance | `mean(child.aggregated.attendance)` |
| avgActivity | `mean(child.aggregated.activity)` |
| centersCount | `count(distinct enrollment.centerId)` по всем детям |
| unreadNotifications | `count(notifications where read = false)` |

**Сейчас:** все значения статичны в `mockDashboard.global`.

### 4.4 UI-расчёты на фронте

| Место | Формула |
|-------|---------|
| ChildCard — полоска оценок | `(gradesAvg / 5) × 100` % ширины |
| ChildCard — полоски attendance/activity | значение = % ширины |
| ActivityPage — полоска места в группе | `((groupSize - groupRank + 1) / groupSize) × 100` |
| GradesChart | child score vs groupAvg по неделям (0–100) |
| ChildDetail gradeHistory (mock) | `score ≈ gradesAvg × 20 ± random(5)` — **нестабильно**, заменить на реальные оценки |

---

## 5. Модули — детально

### 5.1 Дашборд (`/parent`)

**Секции:** приветствие, GlobalStatsRow (5 KPI), карточки детей (`ChildCard`), последние 5 уведомлений, счётчик ачивок родителя.

**Данные на карточке ребёнка:** имя, возраст, центры, score, trend, attendance %, activity %, gradesAvg, ссылка на `/parent/children/:id`.

**Фильтрация:** при выбранном ребёнке в `ChildSwitcher` — только его карточка и алерты с `childId` совпадающим или без childId.

**Mock-персона:** Елена Петрова, дети Анна (c1, trend up) и Иван (c2, trend down).

---

### 5.2 Карточка ребёнка (`/parent/children/:childId`)

**Секции:** шапка (score, trend), график оценок (Recharts), enrollments по центрам, прогресс курсов, отставание (если trend=down), ачивки, контакты (преподаватели + менеджер).

**Откуда данные:**
- `child`, enrollments — из dashboard mock
- gradeHistory, courses, schedule — генерируются в `buildChildDetail()` (шаблонные, не привязаны к реальным enrollment)

**Известные ограничения mock:**
- Расписание всегда Английский/Математика/Scratch независимо от центров ребёнка
- `gradeHistory` использует `Math.random()` — меняется при refetch
- `behindSubjects` только если `trend === 'down'`

---

### 5.3 Расписание (`/parent/schedule`)

**Секции:** недельная таблица, журнал посещаемости + % за период, предстоящие события.

**Поля расписания:** dayOfWeek, startTime, endTime, subject, teacher, centerName, room.

**Статусы посещаемости:** present → зелёный, absent → красный, late → amber, excused → blue.

**Выбор ребёнка:** `selectedChildId ?? children[0].id`.

---

### 5.4 Уведомления (`/parent/notifications`)

**Типы и триггеры (целевые):**

| type | Когда создаётся |
|------|-----------------|
| absence | Преподаватель/система фиксирует пропуск |
| grade | Новая оценка в журнале |
| achievement | Выдана ачивка студенту |
| payment | Просрочка / напоминание об оплате |
| event | Собрание, дедлайн, экзамен |
| message | Сообщение от преподавателя |

**Сейчас:** mark-as-read не реализован; badge в nav = `global.unreadNotifications` (4), не пересчитывается из списка.

---

### 5.5 Финансы (`/parent/finance`)

**Поля:** totalBalance, totalDebt, payments[] (centerName, childName, date, amount, status).

**Статусы:** paid | pending | overdue.

**Mock:** debt 4 500 ₽ (РобоКласс), согласовано с payment-уведомлением n4.

**Целевое:** `totalDebt = sum(invoices where status = overdue)`, интеграция с биллингом центра.

---

### 5.6 Активность / геймификация (`/parent/activity`)

**Секции:** лента активности ребёнка, место в группе по каждому enrollment, ссылки на детей, ачивки родителя.

**Ачивки родителя (mock):** «Активный родитель», «В курсе дел», «Наставник» (без earnedAt = не получена).

**Целевые правила ачивок родителя:** вход 7 дней подряд, прочитаны все уведомления за месяц, оставлен отзыв.

---

### 5.7 Рейтинг центров (`/parent/centers`)

**Поля центра:** name, city, score (0–100), subjects[], trophies.

**Целевой расчёт score центра (ТЗ §6.2, §7):** агрегат скоров студентов центра + бонусы за трофеи/соревнования.

**Сейчас:** порядок = порядок в mock-массиве, не сортировка по score.

---

### 5.8 Обратная связь (`/parent/feedback`)

**Опросы:** title, centerName, deadline, completed.

**Отзыв:** textarea + submit → только local state («демо»).

**Целевое:** POST отзыва, прохождение опроса через отдельный flow.

---

### 5.9 Настройки (`/parent/settings`)

**Поля:** language (ru/en), список детей, 4 toggle приватности.

**Сейчас:** toggles и язык — только local state, save не вызывает API.

---

## 6. ИИ-ассистент

Отдельной страницы у родителя **нет**. По ТЗ (§5.2): родительский ассистент ведёт по платформе и формирует отчёт по ребёнку.

**База знаний RAG:** материалы центров, Excel-данные, расписания, статистика ребёнка (без финансов менеджера).

**Планируемый эндпоинт:** `POST /parent/ai/chat` с контекстом выбранного ребёнка.

---

## 7. Что не реализовано / заглушки

- Авторизация (демо-вход с landing)
- Сохранение настроек, mark-as-read, оплата, прохождение опросов
- ChildSwitcher не синхронизирован с URL `/children/:id`
- Нет real-time уведомлений (WebSocket / push)
- receiptUrl в finance mock не отображается

---

## 8. Связь с другими ролями

| Данные | Кто создаёт | Кто читает (родитель) |
|--------|-------------|------------------------|
| Оценки | Преподаватель → журнал | ChildDetail, уведомления grade |
| Посещаемость | Преподаватель | Schedule, aggregated.attendance |
| Платежи | Менеджер / биллинг | Finance, payment alerts |
| Расписание | Менеджер | Schedule |
| Ачивки студента | Система геймификации | Activity feed, notifications |
| Рейтинг центра | Агрегатор платформы | Centers |

---

## 9. Файлы фронтенда

```
web/src/pages/DashboardPage.tsx
web/src/pages/ChildDetailPage.tsx
web/src/pages/SchedulePage.tsx
web/src/pages/NotificationsPage.tsx
web/src/pages/FinancePage.tsx
web/src/pages/ActivityPage.tsx
web/src/pages/CentersPage.tsx
web/src/pages/FeedbackPage.tsx
web/src/pages/SettingsPage.tsx
web/src/layouts/ParentLayout.tsx
web/src/context/ChildContext.tsx
web/src/api/parentApi.ts
web/src/mocks/data.ts
web/src/types/index.ts
web/src/components/children/ChildCard.tsx
web/src/components/stats/GlobalStatsRow.tsx
web/src/components/notifications/AlertsList.tsx
web/src/components/charts/GradesChart.tsx
web/src/components/layout/ChildSwitcher.tsx
```

---

*Документ актуален для текущего состояния репозитория. При подключении бэкенда обновлять разделы 2, 4 и 7.*
