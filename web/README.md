# EduPlatform — web

Единое Vite-приложение: landing, кабинет родителя и кабинет менеджера.

## Запуск

```bash
cd web
npm install
npm run dev
```

Откройте http://localhost:5173 — выберите роль на главной странице.

## Маршруты

| Путь | Описание |
|------|----------|
| `/` | Выбор: родитель или менеджер |
| `/parent/*` | Кабинет родителя |
| `/manager/*` | Кабинет менеджера (из manager_dashboard_demo.html) |

Стиль — design system из [`manager_dashboard_demo.html`](../manager_dashboard_demo.html): акцент `#534AB7`, Tabler Icons.
