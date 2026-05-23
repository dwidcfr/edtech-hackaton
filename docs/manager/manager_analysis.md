# Кабинет менеджера — analysis

> Статус: **статический UI-прототип**. Данные inline в `web/src/pages/manager/*.tsx`. Единственная локальная логика — toggle onboarding checklist на дашборде. Документ описывает модули центра Sunrise Academy, целевые API и расчёты.

**Маршрут:** `/manager`  
**Layout:** `ManagerLayout` → `ShellLayout`  
**Демо-центр:** Sunrise Academy (Ташкент), score 78, rank #4

---

## 1. Обзор модулей

| Маршрут | Страница | Назначение |
|---------|----------|------------|
| `/manager` | ManagerDashboardPage | KPI центра, активность по предметам, студенты «требуют внимания», onboarding |
| `/manager/students` | ManagerStudentsPage | Реестр студентов, поиск, импорт |
| `/manager/teachers` | ManagerTeachersPage | Карточки преподавателей |
| `/manager/groups` | ManagerGroupsPage | Группы и средний балл |
| `/manager/schedule` | ManagerSchedulePage | Недельная сетка занятий |
| `/manager/finance` | ManagerFinancePage | Доходы, расходы, транзакции |
| `/manager/reports` | ManagerReportsPage | Импорт Excel, графики успеваемости и посещаемости |
| `/manager/rating` | ManagerRatingPage | Позиция центра в городском рейтинге |
| `/manager/ai` | ManagerAiPage | ИИ по данным центра |
| `/manager/settings` | ManagerSettingsPage | Профиль центра, предметы, контакты |

**Topbar:** ИИ → `/manager/ai`; «Добавить студента» → `/manager/students`.

**Sidebar:** Главное · Финансы и отчёты · Платформа.

---

## 2. Источники данных

### Сейчас

| Источник | Описание |
|----------|----------|
| Inline constants | manager/*.tsx |
| ManagerLayout | subtitle «Sunrise Academy» |

Нет API, React Query, Excel parser.

### Целевое (REST API)

| Домен | Эндпоинты (черновик) |
|-------|----------------------|
| Dashboard | `GET /centers/:id/dashboard` |
| Onboarding | `GET/PATCH /centers/:id/onboarding` |
| Students | `GET/POST /centers/:id/students`, `POST .../import` |
| Teachers | `GET/POST /centers/:id/teachers` |
| Groups | `GET/POST /centers/:id/groups` |
| Schedule | `GET/POST /centers/:id/schedule/sessions` |
| Finance | `GET /centers/:id/finance/summary`, `GET .../transactions`, export PDF |
| Reports | `POST .../reports/import`, `GET .../performance-by-group`, `GET .../attendance-by-week` |
| Rating | `GET /centers/ranking?city=`, `GET /centers/:id/ranking` |
| Settings | `GET/PATCH /centers/:id/settings`, logo upload, subjects CRUD |
| ИИ | `POST /centers/:id/ai/chat` |

**Права:** JWT `manager` или `director`, scope = свой `centerId`.

**Onboarding flow (ТЗ):** менеджер загружает Excel → система создаёт студентов, группы, расписание → центр в публичном рейтинге.

---

## 3. Расчёты и формулы

### 3.1 KPI дашборда

| Метрика | Формула | Mock |
|---------|---------|------|
| Всего студентов | `count(enrollments active)` | 142 (+8/мес) |
| Средняя посещаемость | `mean(student.attendance%)` | 87% (+3%) |
| Средний балл | `mean(student.gradesAvg)` | 4.2 (−0.1) |
| Score центра | см. §3.5 | 78 |
| Rank | позиция среди центров города | #4 |

**Дельты (+8, +3%, −0.1):** сравнение с предыдущим месяцем.

### 3.2 Активность по предметам

```
subjectActivity% = mean(activity% of students in subject groups)
```

**Mock:** Математика 88%, Английский 75%, Физика 62%, Химия 91%, История 54%.

Bar width = процент напрямую.

### 3.3 Студенты «требуют внимания»

**Критерии отбора (целевые):**

```
attendance < 60%  → Критично
attendance < 75%  → Внимание
gradesAvg < 3.0   → Критично / Внимание
score < 50        → Критично
```

**Mock rows:** Иванов (52%), Петров (58%), Сидорова (avg 2.8), Нуров (65%).

### 3.4 Onboarding checklist

**Логика UI:** `doneCount = steps.filter(done).length` — единственный `useState` на модуле.

**Целевые шаги (пример):**
1. Загрузить студентов
2. Создать группы
3. Назначить преподавателей
4. Загрузить расписание
5. Пригласить пользователей

`PATCH /centers/:id/onboarding/steps/:stepId`.

### 3.5 Score и рейтинг центра (ТЗ §6.2, §7)

```
centerScore = aggregate(student.score for all active students in center)
            + bonus_trophies
            + competition_results
```

**Публичный рейтинг:** сортировка centerScore DESC, фильтры city, subject, age.

**Mock rating page:**
| Rank | Center | Score |
|------|--------|-------|
| 1 | Elite School | 94 |
| 2 | BrainUp Center | 89 |
| 3 | IQ Academy | 82 |
| 4 | **Sunrise Academy** | 78 |
| 5 | TopMind | 71 |

**Gap to next:** `82 - 78 = 4` (до 3-го места) — в mock захардкожено текстом.

### 3.6 Финансы

```
profit = income - expenses  // за период
```

**Mock май 2026:**
- Доход: 12 400 000 сум
- Расход: 4 800 000 сум
- Прибыль: 7 600 000 сум (= разница)

**Транзакции:** tuition (+), payroll (−), rent (−).

### 3.7 Отчёты — успеваемость группы

```
groupPerformance% = normalized(groupAvg)  // bar width
groupAvgGrade = mean(grades in group)   // число справа (4.4, 4.1…)
```

**Mock:** Математика A 85%/4.4, Английский B 73%/4.1, Физика C 55%/3.5, Химия A 79%/4.2.

### 3.8 Отчёты — посещаемость по неделям

```
weekAttendance% = present / scheduled × 100  // по всем группам центра
```

**Mock:** 91%, 88%, 82%, 87% — неделя 3 подсвечена amber (<85%).

### 3.9 Import Excel (целевой pipeline)

```
POST /centers/:id/reports/import
→ parse sheets: students | grades | attendance
→ validate + upsert DB
→ recalculate scores, group stats, center score
→ trigger notifications
```

**UI hint:** «Студенты, оценки, посещаемость» — upload zone без handler.

---

## 4. Модули — детально

### 4.1 Дашборд (`/manager`)

**Секции:** 4 metrics, subject activity bars, AI preview (click → `/manager/ai`), attention table, onboarding.

**AI preview:** статический текст, не live chat.

---

### 4.2 Студенты (`/manager/students`)

**Колонки:** студент, группа, attendance % + bar, score ring, status badge.

**Mock 5 студентов** — пересекаются с teacher/student demo (Алия, Иванов, Сидорова, Назаров…).

**Actions:** поиск, импорт Excel, добавить — без handlers.

**Score color:** crit/warn/default по порогам attendance.

---

### 4.3 Преподаватели (`/manager/teachers`)

**Карточка:** name, subject, groups count, students count, status, optional «Топ месяца».

**Mock:**
| Teacher | Groups | Students | Status |
|---------|--------|----------|--------|
| Алишер Набиев | 3 | 42 | Активен, Топ месяца |
| Гульнора Фазилова | 2 | 28 | Активна |
| Рустам Акбаров | 2 | 31 | Замещение |

**Aggregates:** `count(groups where teacherId)`, `sum(students in those groups)`.

---

### 4.4 Группы (`/manager/groups`)

**Колонки:** название, предмет, преподаватель, число студентов, avg score %, статус.

**Статус «Внимание»:** если group avg < порога (mock: Физика C 61%).

**Связь:** группы = anchor для schedule, journal, leaderboard.

---

### 4.5 Расписание (`/manager/schedule`)

**Сетка:** 5 дней × 2 слота (09:00, 11:00), 10 ячеек.

**Поля ячейки:** time, group name, teacher surname, color class.

**Создание:** `POST session { groupId, dayOfWeek, start, end, room? }`.

**Потребители:** teacher home, student schedule, parent schedule.

---

### 4.6 Финансы (`/manager/finance`)

**Валюта:** UZS (сум).

**Export PDF:** кнопка без handler.

**Parent finance:** overdue payments могут генерировать parent notifications (см. parent_analysis).

---

### 4.7 Отчёты (`/manager/reports`)

**Import zone + 2 charts** (group performance, weekly attendance).

**Export Excel/PDF:** заглушки.

**Источник данных charts:** агрегаты из journal + attendance после import или live data.

---

### 4.8 Рейтинг (`/manager/rating`)

**Highlight card:** текущий центр, gap до следующего места.

**Таблица:** top centers in Tashkent, badge «Вы» на своей строке.

**Связь с parent `/parent/centers`:** тот же marketplace, но parent mock использует Москву/СПб — **разные demo universes** (известное расхождение).

---

### 4.9 ИИ (`/manager/ai`)

**Статический диалог:**
- At-risk students с метриками
- Отчёт по посещаемости за май (avg 87%, best/worst group)

**RAG (ТЗ §5.3):** Excel, финансы, статистика центра, расписания.

**Tools:** list_at_risk, monthly_attendance_report, center_score_advice.

---

### 4.10 Настройки (`/manager/settings`)

**Поля центра:**

| Поле | Default |
|------|---------|
| name | Sunrise Academy |
| city | Ташкент |
| description | Учебный центр по точным и гуманитарным наукам |
| hours | Пн–Сб, 09:00–19:00 |
| subjects | Математика, Английский, Физика, Химия, История |
| phone | +998 71 123 45 67 |
| Instagram / Telegram | @sunriseacademy_uz |

**Uncontrolled inputs** — Save без API.

**Влияние:** публичный профиль центра, фильтры рейтинга, subject activity.

---

## 5. Demo universe (Sunrise Academy)

| Entity | Values |
|--------|--------|
| Subjects | 5 предметов |
| Groups | Математика A, Английский B, Физика C, Химия A |
| Teachers | 3 (shared with teacher/student modules) |
| At-risk | Иванов, Петров, Сидорова, Нуров |
| Currency | UZS |
| Period | May 2026 |

---

## 6. Связь с другими ролями

| Менеджер | Эффект |
|----------|--------|
| Import students/groups | Teacher rosters, student profile |
| Schedule | Teacher/student/parent schedule |
| Center settings | Public rating, marketplace |
| Finance | Parent payments (future) |
| Reports import | Grades/attendance → score engine |
| Onboarding complete | Center visible in rating (ТЗ §7) |

| Другие роли → Manager |
|-----------------------|
| Teacher grades/attendance | Dashboard metrics, reports |
| Student activity | Subject activity bars |
| Platform | Global center ranking |

---

## 7. Что не реализовано

- API, auth, Excel import/export
- CRUD students/teachers/groups/schedule
- Finance integrations
- AI chat input
- Связь parent centers (Moscow) с manager center (Tashkent) — разные mock-наборы

---

## 8. Файлы фронтенда

```
web/src/pages/manager/ManagerDashboardPage.tsx
web/src/pages/manager/ManagerStudentsPage.tsx
web/src/pages/manager/ManagerTeachersPage.tsx
web/src/pages/manager/ManagerGroupsPage.tsx
web/src/pages/manager/ManagerSchedulePage.tsx
web/src/pages/manager/ManagerFinancePage.tsx
web/src/pages/manager/ManagerReportsPage.tsx
web/src/pages/manager/ManagerRatingPage.tsx
web/src/pages/manager/ManagerAiPage.tsx
web/src/pages/manager/ManagerSettingsPage.tsx
web/src/layouts/ManagerLayout.tsx
web/src/config/navigation.ts  → managerNav, managerTitles
```

---

## 9. Общая архитектура (целевая)

```
                    ┌─────────────────┐
                    │  Excel Import   │
                    └────────┬────────┘
                             ▼
┌──────────┐    ┌──────────────────────┐    ┌─────────────┐
│ Manager  │───▶│ PostgreSQL (core)    │───▶│ Score Engine│
│  CRUD    │    │ students,groups,...  │    └──────┬──────┘
└──────────┘    └──────────────────────┘           │
       │                    │                        ▼
       │                    │              ┌─────────────────┐
       └────────────────────┼─────────────▶│ Center Ranking  │
                            │              └─────────────────┘
                            ▼
              ┌─────────────────────────────┐
              │ Teacher / Student / Parent  │
              │ read APIs by role           │
              └─────────────────────────────┘
                            │
                            ▼
              ┌─────────────────────────────┐
              │ RAG / AI (per-role context) │
              └─────────────────────────────┘
```

---

*Обновлять при появлении backend и унификации mock-данных между ролями.*
