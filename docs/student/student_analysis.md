# Кабинет студента — analysis

> Статус: **статический UI-прототип**. Все данные захардкожены в компонентах страниц. API-слоя нет (`studentApi.ts` отсутствует). Документ фиксирует экраны, поля, целевые источники данных и правила расчёта.

**Маршрут:** `/student`  
**Layout:** `StudentLayout` → `ShellLayout`  
**Демо-персона:** Алия Карим, группа «Математика A», Sunrise Academy, скор 92, место #3

---

## 1. Обзор модулей

| Маршрут | Страница | Sidebar | Назначение |
|---------|----------|---------|------------|
| `/student` | StudentHomePage | ✓ Главная | Дашборд: предметы, расписание на сегодня, последние оценки, мини-рейтинг |
| `/student/grades` | StudentGradesPage | ✓ Все оценки | Успеваемость по предметам, журнал, календарь посещаемости |
| `/student/schedule` | StudentSchedulePage | ✓ Расписание | Недельная сетка занятий |
| `/student/courses` | StudentCoursesPage | ✓ Курсы и материалы | Прогресс по курсам |
| `/student/chat` | StudentChatPage | ✓ Чат | Контакты преподавателей и одногруппников |
| `/student/achievements` | StudentAchievementsPage | ✓ Ачивки и трофеи | Бейджи и сертификаты |
| `/student/group` | StudentGroupPage | ✓ Рейтинг группы | Полная таблица лидерборда |
| `/student/ai` | StudentAiPage | ✓ ИИ-ассистент | Чат с RAG по программе центра |
| `/student/notifications` | StudentNotificationsPage | ✗ (колокольчик) | Уведомления |

**Topbar:** кнопка ИИ → `/student/ai`; колокольчик с точкой → `/student/notifications`.

---

## 2. Источники данных

### Сейчас

| Источник | Где |
|----------|-----|
| Inline constants | Каждый файл в `web/src/pages/student/*.tsx` |
| Layout profile | `StudentLayout.tsx` (АК, скор 92) |

Нет React Query, fetch, контекста студента.

### Целевое (REST API)

| Домен | Эндпоинты (черновик) |
|-------|----------------------|
| Профиль | `GET /students/me` |
| Предметы | `GET /students/me/subjects` |
| Оценки | `GET /students/me/grades?month=&subject=` |
| Посещаемость | `GET /students/me/attendance?month=` |
| Расписание | `GET /students/me/schedule?date=` / `?week=` |
| Курсы | `GET /students/me/courses`, `GET /courses/:id` |
| Лидерборд | `GET /groups/:groupId/leaderboard` |
| Ачивки | `GET /students/me/achievements` |
| Сертификаты | `GET /students/me/certificates`, `GET /certificates/:id/pdf` |
| Контакты | `GET /students/me/teachers`, `GET /groups/:id/members` |
| Чат | `GET /conversations`, WebSocket |
| Уведомления | `GET /students/me/notifications`, `PATCH .../read` |
| ИИ | `POST /students/me/ai/chat` |

**Права:** JWT с ролью `student`, scope = свой `studentId` и группы зачисления.

---

## 3. Расчёты и формулы

### 3.1 Скор студента (ТЗ §6.2)

```
score (0–100) = w_att × attendance% + w_gr × (gradesAvg/5×100) + w_act × activity%
```

**Компоненты:**

| Компонент | Источник данных |
|-----------|-----------------|
| attendance% | Журнал посещаемости (отметки преподавателя) |
| gradesAvg | Среднее по журналу оценок за период (обычно текущий месяц) |
| activity% | Задания, материалы, опросы, streak |

**Mock:** скор 92 задан вручную; не выводится из bars на странице grades.

### 3.2 Средний балл по предмету

```
subjectAvg = mean(grades where subject = X)  // шкала 1–5
```

**На Home:** Математика 4.6, Английский 4.2, Физика 3.8, Химия 4.4.

**На Grades:** bar width (92%, 84%…) — **отдельное поле**, не равно `gradesAvg/5×100`. В проде унифицировать: либо bar = нормализованный avg, либо отдельная метрика «успеваемость».

### 3.3 Рейтинг в группе

```
rank = position by score DESC within groupId
```

**Mock:** 18 человек в группе, в UI показано 5–6 строк.

**Связь с приватностью родителя:** если `showChildInLeaderboard = false`, студент скрыт или анонимизирован в публичном лидерборде группы.

### 3.4 Streak («7 дней подряд»)

```
streak = consecutive calendar days with login OR completed assignment (правило центра)
```

**Mock:** badge на Home + ачивка «Огненная серия» + уведомление.

### 3.5 Прогресс курса

```
progressPercent = completedTopics / totalTopics × 100
```

**Mock courses:** Математика 3/12 (25%), Английский 6/8 (75%), и т.д.

### 3.6 Badge цвета оценок (UI)

| Оценка | CSS class |
|--------|-----------|
| 5, 4 | badge-green |
| 3 | badge-amber |
| 2 | badge-red |

### 3.7 Посещаемость за месяц

```
attendance% = present_sessions / total_sessions × 100
```

**Mock:** сетка дней мая (13 present, 1 absent) + заголовок «95%» — **не пересчитывается** из сетки.

---

## 4. Модули — детально

### 4.1 Главная (`/student`)

**Секции:**
1. Profile card — имя, группа, badges (#3, streak), score ring
2. Мои предметы — 4 предмета с avg и badge
3. Сегодня — 3 слота (09:00, 11:00, 14:00), дата «пн, 23 мая»
4. Последние оценки — 5 строк + link на grades
5. Рейтинг группы — top 5

**Откуда в проде:** агрегация из `GET /students/me` + параллельные запросы schedule/today, grades?limit=5, leaderboard?limit=5.

---

### 4.2 Все оценки (`/student/grades`)

**Секции:** bars по предметам, полная таблица (8 записей, май 2026), календарь посещаемости.

**Поля таблицы:** предмет, тема, дата, оценка.

**Источник оценок в проде:** журнал преподавателя (`teacher/journal`) → read-only для студента.

---

### 4.3 Расписание (`/student/schedule`)

**Сетка:** Пн–Пт, слоты 09:00 и 11:00, 10 ячеек.

**Поля ячейки:** time, subject, teacher (фамилия), цвет по предмету.

**Источник:** расписание центра (`manager/schedule`) + привязка к группе студента.

---

### 4.4 Курсы и материалы (`/student/courses`)

**Карточка курса:** name, teacher, topic count, progress %, «N из M тем», кнопка «Открыть курс».

**Материалы:** на этой странице не список файлов, только прогресс. Файлы загружает преподаватель (`teacher/materials`) → студент видит внутри курса.

**Кнопка «Открыть курс»:** заглушка, handler нет.

---

### 4.5 Чат (`/student/chat`)

**Колонки:** преподаватели (3), одногруппники (3).

**Поля:** initials, name, meta (предмет, online/last seen, rank+score).

**Online:** зелёная точка 7–8px.

**В проде:** messaging service + presence; клик по строке → thread (сейчас cursor:pointer без action).

---

### 4.6 Ачивки (`/student/achievements`)

**Сетка 4×2:** 6 открытых, 2 locked (opacity 0.35).

**Правила (целевые примеры):**

| Ачивка | Условие |
|--------|---------|
| Огненная серия | streak ≥ 7 |
| Отличник | gradesAvg ≥ 4.5 |
| 100% месяц | attendance = 100% за месяц |
| Топ-3 группы | groupRank ≤ 3 |
| Лидер группы | groupRank = 1 |
| Скор 100 | score = 100 |

**Сертификат:** PDF от центра после завершения уровня (English Intermediate).

---

### 4.7 Рейтинг группы (`/student/group`)

**Таблица:** rank, студент, score, attendance %, иконки ачивок.

**Подсветка:** строка `(вы)` — background #EEEDFE.

**Расширение Home leaderboard:** те же данные, больше строк (6 из 18).

---

### 4.8 ИИ-ассистент (`/student/ai`)

**Контент:** статический диалог (2-й закон Ньютона, расписание на сегодня).

**RAG-контекст (ТЗ §5):** учебные материалы Sunrise Academy, программа курсов, личные оценки/расписание.

**Quick actions:** «Объясни тему», «Как поднять скор», «Моё расписание» — без handler.

**Input/send:** декоративные.

**Целевой flow:** `POST /students/me/ai/chat` → stream; tools: search_materials, get_schedule, get_grades.

---

### 4.9 Уведомления (`/student/notifications`)

**Типы в mock:**
- achievement — Огненная серия
- grade — Математика 5, Физика 4
- material — загрузка материала преподавателем

**Unread:** фиолетовая точка; bell dot в layout не привязан к count.

---

## 5. Согласованность данных между страницами

| Поле | Значение | Где используется |
|------|----------|------------------|
| Скор | 92 | Layout, Home, Group, Chat |
| Место | #3 | Home, Group |
| Группа | Математика A · 18 | Home, Chat, Group |
| Subject avgs | 4.6 / 4.2 / 3.8 / 4.4 | Home, Grades bars |
| Расписание сегодня | 3 урока, те же аудитории | Home, AI ответ |
| Streak | 7 дней | Home, Achievements, Notifications |
| Преподаватели | Набиев, Фазилова, Акбаров | Chat, Courses, Schedule |

**Расхождение:** на Grades bar width ≠ gradesAvg/5 для Физики (64% vs 3.8→76%) — артеfact mock.

---

## 6. Связь с другими ролями

| Действие | Роль-источник | Отражение у студента |
|----------|---------------|----------------------|
| Выставить оценку | Преподаватель | grades, notifications, score |
| Отметить посещаемость | Преподаватель | attendance grid, score |
| Загрузить материал | Преподаватель | courses, notification |
| Создать расписание | Менеджер | schedule |
| Зачислить в группу | Менеджер | group, subjects |
| Выдать сертификат | Система/центр | achievements |

---

## 7. Что не реализовано

- API и авторизация
- Открытие курса, чат, отправка ИИ, скачивание PDF
- Real-time уведомления
- Фильтры по месяцу/предмету на grades (только статичный UI)

---

## 8. Файлы фронтенда

```
web/src/pages/student/StudentHomePage.tsx
web/src/pages/student/StudentGradesPage.tsx
web/src/pages/student/StudentSchedulePage.tsx
web/src/pages/student/StudentCoursesPage.tsx
web/src/pages/student/StudentChatPage.tsx
web/src/pages/student/StudentAchievementsPage.tsx
web/src/pages/student/StudentGroupPage.tsx
web/src/pages/student/StudentAiPage.tsx
web/src/pages/student/StudentNotificationsPage.tsx
web/src/layouts/StudentLayout.tsx
web/src/config/navigation.ts  → studentNav, studentTitles
```

---

*Обновлять при появлении `studentApi.ts` и бэкенд-контрактов.*
