# Кабинет преподавателя — analysis

> Статус: **статический UI-прототип** (перенесён из `teacher_dashboard_v2.html` в Vite). Данные inline в `web/src/pages/teacher/*.tsx`. Единственная интерактивность — переключение present/absent на странице посещаемости (local state). Документ описывает экраны, поля, целевые API и расчёты.

**Маршрут:** `/teacher`  
**Layout:** `TeacherLayout` → `ShellLayout`  
**Демо-персона:** Алишер Набиев — Математика, Химия — 3 группы, 76 студентов — Sunrise Academy

---

## 1. Обзор модулей

| Маршрут | Страница | Назначение |
|---------|----------|------------|
| `/teacher` | TeacherHomePage | Профиль + расписание на сегодня |
| `/teacher/journal` | TeacherJournalPage | Журнал оценок, статистика группы, выставление оценок |
| `/teacher/attendance` | TeacherAttendancePage | Отметка посещаемости на занятии |
| `/teacher/students` | TeacherStudentsPage | Сводная таблица студентов по всем группам |
| `/teacher/materials` | TeacherMaterialsPage | Загрузка и список материалов |
| `/teacher/chat` | TeacherChatPage | Контакты студентов и коллег |
| `/teacher/achievements` | TeacherAchievementsPage | Профессиональные звания и сертификаты |
| `/teacher/ai` | TeacherAiPage | ИИ по группам и студентам |

**Topbar:** «ИИ-ассистент» → `/teacher/ai`; «Выставить оценку» → `/teacher/journal`.

**Sidebar sections:** Мои занятия · Достижения · Помощник.

---

## 2. Источники данных

### Сейчас

| Источник | Описание |
|----------|----------|
| Inline arrays | Каждая страница teacher/*.tsx |
| TeacherLayout | Профиль в sidebar footer |

Нет API, React Query, общего mock-модуля.

### Целевое (REST API)

| Домен | Эндпоинты (черновик) |
|-------|----------------------|
| Профиль | `GET /teacher/profile` |
| Группы преподавателя | `GET /teacher/groups` |
| Расписание | `GET /teacher/schedule?date=`, `GET /teacher/schedule/week` |
| Журнал | `GET /teacher/journal?groupId=&month=`, `POST /teacher/grades` |
| Экспорт журнала | `GET /teacher/journal/export?format=xlsx` |
| Посещаемость | `GET /teacher/attendance?groupId=&sessionDate=`, `PUT /teacher/attendance` |
| Студенты | `GET /teacher/students?groupId=` |
| Материалы | `GET /teacher/materials`, `POST /teacher/materials/upload` |
| Чат | `GET /teacher/chat/contacts`, messaging API |
| Достижения | `GET /teacher/achievements/titles`, `GET /teacher/achievements/certificates` |
| PDF сертификата | `GET /teacher/achievements/certificates/:id/pdf` |
| ИИ | `POST /teacher/ai/chat` |

**Права:** JWT `teacher`, доступ только к своим `groupId` и студентам этих групп.

**Scope данных:** centerId через employment; фильтрация на бэкенде обязательна.

---

## 3. Расчёты и формулы

### 3.1 Средний балл группы

```
groupAvg = mean(all grades in group for period)
```

**Mock journal:** 4.4 для Математика A.

**Отличники:** count(students where avg ≥ 4.5) — mock: 8 из 18.

**Нуждаются в помощи:** count(students where avg < 3.0 OR attendance < 70%) — mock: 2.

### 3.2 Распределение оценок (bars на journal)

```
pct_grade_N = count(grades = N) / count(all grades) × 100
```

**Mock:** пятёрок 55%, четвёрок 28%, троек 12%, двоек 5%.

### 3.3 Средний балл студента (строка журнала)

```
studentAvg = mean(grade entries for student in period)
```

**Mock:** предвычислено (5.0, 4.7, 4.3, 3.0, 2.3).

**Badge цвета:** 5/4 green, 3 amber, 2 red.

### 3.4 Посещаемость за месяц (студент)

```
monthAttendance% = present / total_sessions_in_month × 100
```

**Mock:** 98%, 95%, 92%, 71%, 52% — согласовано с manager/student views для тех же имён.

### 3.5 Скор студента (колонка «Скор» на students)

Тот же агрегат, что у студента (ТЗ §6.2): attendance + grades + activity → 0–100.

**UI цвет score:**
- ≥ 80 → `#534AB7`
- ≥ 50 → `#BA7517`
- < 50 → `#E24B4A`

### 3.6 Статус риска (студент)

| Статус | Правило (целевое) |
|--------|-------------------|
| Отлично | score ≥ 85 AND avg ≥ 4.5 |
| Хорошо | score ≥ 70 AND avg ≥ 4.0 |
| Внимание | avg < 3.5 OR attendance < 75% |
| Критично | avg < 3.0 OR attendance < 60% |

**Mock:** статус задан вручную в массиве.

### 3.7 Профессиональные звания преподавателя

| Звание | Условие (целевое) |
|--------|-------------------|
| Топ преподаватель | Лучший avg score групп за месяц в центре |
| 100% успеваемость | Все студенты группы avg ≥ 4.0 за месяц |
| Наставник года | ≥ 5 студентов улучшили avg на ≥ 0.5 за период |
| Эксперт платформы | 12 месяцев активности |
| Легенда | 100 выпускников (completed program) |
| Топ-1 центра | #1 по метрикам центра за год |

**Locked:** `earnedAt IS NULL` → UI class `achiev-locked`.

---

## 4. Модули — детально

### 4.1 Главная (`/teacher`)

**Секции:**
1. Profile card — badges «Топ преподаватель месяца», «3 группы · 76 студентов»
2. Расписание на сегодня — 3 слота с time block, divider, meta, кнопка «Отметить посещ.»
3. Footer — «ещё 6 занятий на неделе» + link на AI

**Поля слота:** start, end, lesson name, student count, room, colors.

**Mock groups в расписании:** Математика A, Химия A, Математика B.

**Откуда в проде:**
- `GET /teacher/schedule?date=today`
- weekly count из `GET /teacher/schedule/week`

**Примечание:** дата «пн, 23 мая» статична (23.05.2026 — суббота в календаре, в UI подпись demo).

---

### 4.2 Журнал оценок (`/teacher/journal`)

**Toolbar:** select группы, select месяца, Export.

**Статистика:** 3 KPI + 4 distribution bars.

**Таблица:** студент × даты (20.05, 12.05, 05.05) + средний + dropdown выставить.

**Интерактивность:**
- Dropdown оценки — **без submit**
- Select/Export — **без handler**

**Write flow (целевой):**
1. `POST /teacher/grades` { studentId, groupId, date, value, topic? }
2. Пересчёт group stats на бэкенде
3. Триггер notification → student, parent
4. Пересчёт score

---

### 4.3 Посещаемость (`/teacher/attendance`)

**Toolbar:** группа, дата занятия, «Сохранить».

**Таблица:** студент, кнопки ✓/✗, % за месяц.

**Интерактивность (единственная на модуле):**
```typescript
setStatus(studentId, 'present' | 'absent')
```
Local state only; Save не вызывает API.

**Write flow (целевой):**
```
PUT /teacher/attendance
{ sessionId, records: [{ studentId, status: present|absent|late|excused }] }
```
→ пересчёт monthAttendance%, score, risk status, parent notification on absent.

---

### 4.4 Мои студенты (`/teacher/students`)

**Фильтр группы:** select без логики фильтрации.

**Колонки:** студент, группа, скор, посещаемость %, средний балл, статус badge.

**Mock 5 студентов:** Назаров, Алия, Бекзод, Сидорова, Иванов (+ Хасанов на manager view).

**Источник в проде:** join enrollments + aggregated metrics service (read-only для teacher).

---

### 4.5 Материалы (`/teacher/materials`)

**Секции:** upload button, drag-drop zone, таблица файлов.

**Поля файла:** name, type (pdf/doc/ppt), target group(s), upload date.

**Целевой upload:**
```
POST /teacher/materials/upload  multipart/form-data
{ file, groupIds[], title? }
→ S3 + metadata in DB
→ notification to students in groups
```

**Студент видит:** courses/materials (student role).

---

### 4.6 Чат (`/teacher/chat`)

**Колонки:** студенты (4) с risk badges, коллеги (2) с online.

**Risk badges:** зеркало статусов students page (Внимание, Критично).

**В проде:** contacts из messaging; online via presence; student flags из analytics service.

---

### 4.7 Сертификаты и звания (`/teacher/achievements`)

**Звания:** 3×2 grid, locked/unlocked.

**Сертификаты:** 2 записи с PDF button (без download).

**Генерация PDF:** шаблон центра + данные achievement engine.

---

### 4.8 ИИ-ассистент (`/teacher/ai`)

**Статический сценарий:**
- Расписание на неделю (9 занятий)
- 3 студента в зоне риска (+ Нуров Д. только здесь)

**RAG-контекст (ТЗ §5.2):** группы преподавателя, журнал, посещаемость, расписание.

**Quick actions:** «Статистика по группе», «Кто отстаёт», «Моё расписание».

**Tools для LLM (целевые):**
- `get_teacher_schedule(week)`
- `get_group_stats(groupId)`
- `list_at_risk_students(threshold)`
- `get_student_summary(studentId)`

---

## 5. Общая модель данных (demo)

| Сущность | Значения |
|----------|----------|
| Teacher | Алишер Набиев |
| Center | Sunrise Academy |
| Groups | Математика A (18), Химия A (16), Математика B (14) |
| Shared students | Назаров З., Алия К., Бекзод М., Сидорова М., Иванов А. |
| Colleagues | Гульнора Фазилова, Рустам Акбаров |

**Cross-role:** те же студенты и преподаватель фигурируют в student/manager кабинетах (Sunrise Academy universe).

---

## 6. Связь с другими ролями

| Преподаватель создаёт | Потребители |
|----------------------|-------------|
| Оценки | Student (grades), Parent (notifications, charts), Manager (reports) |
| Посещаемость | Student, Parent (schedule), Score engine |
| Материалы | Student (courses) |
| (будущее) Сообщения | Student/Parent chat |

| Менеджер создаёт | Преподаватель читает |
|------------------|---------------------|
| Группы, расписание | Home schedule, journal group list |
| Зачисление студентов | students, attendance roster |

---

## 7. Что не реализовано

- API, auth, persist grades/attendance/upload
- Фильтры group/month/date
- Export, PDF download
- Chat thread, AI input
- Real-time online status

---

## 8. Файлы фронтенда

```
web/src/pages/teacher/TeacherHomePage.tsx
web/src/pages/teacher/TeacherJournalPage.tsx
web/src/pages/teacher/TeacherAttendancePage.tsx
web/src/pages/teacher/TeacherStudentsPage.tsx
web/src/pages/teacher/TeacherMaterialsPage.tsx
web/src/pages/teacher/TeacherChatPage.tsx
web/src/pages/teacher/TeacherAchievementsPage.tsx
web/src/pages/teacher/TeacherAiPage.tsx
web/src/layouts/TeacherLayout.tsx
web/src/config/navigation.ts  → teacherNav, teacherTitles
web/src/styles/design-system.css  → slot-schedule, grade-select, attend-btn
```

**Источник макета:** `teacher_dashboard_v2.html` (legacy, не подключён к Vite).

---

*Обновлять при добавлении `teacherApi.ts` и контрактов с score/notification сервисами.*
