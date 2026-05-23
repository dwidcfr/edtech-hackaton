import type { ReactNode } from 'react';

export interface NavItem {
  to: string;
  label: string;
  icon: ReactNode;
  end?: boolean;
  badge?: number;
}

export interface NavSection {
  label: string;
  items: NavItem[];
}

export const managerNav: NavSection[] = [
  {
    label: 'Главное',
    items: [
      { to: '/manager', label: 'Дашборд', end: true, icon: null },
      { to: '/manager/students', label: 'Студенты', icon: null },
      { to: '/manager/teachers', label: 'Преподаватели', icon: null },
      { to: '/manager/groups', label: 'Группы', icon: null },
      { to: '/manager/schedule', label: 'Расписание', icon: null },
    ],
  },
  {
    label: 'Финансы и отчёты',
    items: [
      { to: '/manager/finance', label: 'Финансы', icon: null },
      { to: '/manager/reports', label: 'Отчёты', icon: null },
    ],
  },
  {
    label: 'Платформа',
    items: [
      { to: '/manager/rating', label: 'Рейтинг', icon: null },
      { to: '/manager/ai', label: 'ИИ-ассистент', icon: null },
      { to: '/manager/settings', label: 'Настройки центра', icon: null },
    ],
  },
];

export const managerTitles: Record<string, string> = {
  '/manager': 'Дашборд',
  '/manager/students': 'Студенты',
  '/manager/teachers': 'Преподаватели',
  '/manager/groups': 'Группы',
  '/manager/schedule': 'Расписание',
  '/manager/finance': 'Финансы',
  '/manager/reports': 'Отчёты',
  '/manager/rating': 'Рейтинг центров',
  '/manager/ai': 'ИИ-ассистент',
  '/manager/settings': 'Настройки центра',
};

export const parentNav: NavSection[] = [
  {
    label: 'Главное',
    items: [
      { to: '/parent', label: 'Дашборд', end: true, icon: null },
      { to: '/parent/schedule', label: 'Расписание', icon: null },
      { to: '/parent/notifications', label: 'Уведомления', icon: null },
    ],
  },
  {
    label: 'Семья',
    items: [
      { to: '/parent/finance', label: 'Финансы', icon: null },
      { to: '/parent/activity', label: 'Активность', icon: null },
      { to: '/parent/centers', label: 'Центры', icon: null },
    ],
  },
  {
    label: 'Платформа',
    items: [
      { to: '/parent/feedback', label: 'Обратная связь', icon: null },
      { to: '/parent/settings', label: 'Настройки', icon: null },
    ],
  },
];

export const parentTitles: Record<string, string> = {
  '/parent': 'Дашборд',
  '/parent/schedule': 'Расписание и посещаемость',
  '/parent/notifications': 'Уведомления',
  '/parent/finance': 'Финансы',
  '/parent/activity': 'Геймификация',
  '/parent/centers': 'Рейтинг центров',
  '/parent/feedback': 'Обратная связь',
  '/parent/settings': 'Профиль и настройки',
};

export const studentNav: NavSection[] = [
  {
    label: 'Моё обучение',
    items: [
      { to: '/student', label: 'Главная', end: true, icon: null },
      { to: '/student/grades', label: 'Все оценки', icon: null },
      { to: '/student/schedule', label: 'Расписание', icon: null },
      { to: '/student/courses', label: 'Курсы и материалы', icon: null },
      { to: '/student/chat', label: 'Чат', icon: null },
    ],
  },
  {
    label: 'Геймификация',
    items: [
      { to: '/student/achievements', label: 'Ачивки и трофеи', icon: null },
      { to: '/student/group', label: 'Рейтинг группы', icon: null },
    ],
  },
  {
    label: 'Помощник',
    items: [{ to: '/student/ai', label: 'ИИ-ассистент', icon: null }],
  },
];

export const studentTitles: Record<string, string> = {
  '/student': 'Главная',
  '/student/grades': 'Все оценки',
  '/student/schedule': 'Расписание',
  '/student/courses': 'Курсы и материалы',
  '/student/chat': 'Чат',
  '/student/achievements': 'Ачивки и трофеи',
  '/student/group': 'Рейтинг группы',
  '/student/ai': 'ИИ-ассистент',
  '/student/notifications': 'Уведомления',
};

export const teacherNav: NavSection[] = [
  {
    label: 'Мои занятия',
    items: [
      { to: '/teacher', label: 'Главная', end: true, icon: null },
      { to: '/teacher/journal', label: 'Журнал оценок', icon: null },
      { to: '/teacher/attendance', label: 'Посещаемость', icon: null },
      { to: '/teacher/students', label: 'Мои студенты', icon: null },
      { to: '/teacher/materials', label: 'Материалы', icon: null },
      { to: '/teacher/chat', label: 'Чат', icon: null },
    ],
  },
  {
    label: 'Достижения',
    items: [{ to: '/teacher/achievements', label: 'Сертификаты и звания', icon: null }],
  },
  {
    label: 'Помощник',
    items: [{ to: '/teacher/ai', label: 'ИИ-ассистент', icon: null }],
  },
];

export const teacherTitles: Record<string, string> = {
  '/teacher': 'Главная',
  '/teacher/journal': 'Журнал оценок',
  '/teacher/attendance': 'Посещаемость',
  '/teacher/students': 'Мои студенты',
  '/teacher/materials': 'Учебные материалы',
  '/teacher/chat': 'Чат',
  '/teacher/achievements': 'Сертификаты и звания',
  '/teacher/ai': 'ИИ-ассистент',
};
