import type { ComponentType } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  IconArrowLeft,
  IconBell,
  IconBook,
  IconCalendar,
  IconChartBar,
  IconClipboardList,
  IconFileAnalytics,
  IconLayoutDashboard,
  IconLayoutList,
  IconMessage,
  IconMessages,
  IconRobot,
  IconSchool,
  IconSettings,
  IconStar,
  IconTrophy,
  IconUpload,
  IconUsers,
  IconAward,
} from '@tabler/icons-react';
import type { NavSection } from '@/config/navigation';

const iconMap: Record<string, ComponentType<{ size?: number }>> = {
  Дашборд: IconLayoutDashboard,
  Главная: IconLayoutDashboard,
  Студенты: IconUsers,
  Преподаватели: IconSchool,
  Группы: IconLayoutList,
  Расписание: IconCalendar,
  Финансы: IconChartBar,
  Отчёты: IconFileAnalytics,
  Рейтинг: IconTrophy,
  'ИИ-ассистент': IconRobot,
  'Настройки центра': IconSettings,
  Настройки: IconSettings,
  Уведомления: IconBell,
  Активность: IconStar,
  Центры: IconTrophy,
  'Обратная связь': IconMessage,
  'Все оценки': IconClipboardList,
  'Журнал оценок': IconClipboardList,
  Посещаемость: IconCalendar,
  'Мои студенты': IconUsers,
  Материалы: IconUpload,
  'Курсы и материалы': IconBook,
  Чат: IconMessages,
  'Ачивки и трофеи': IconTrophy,
  'Сертификаты и звания': IconAward,
  'Рейтинг группы': IconUsers,
};

interface ShellLayoutProps {
  roleLabel: string;
  subtitle: string;
  nav: NavSection[];
  titles: Record<string, string>;
  topbarActions?: React.ReactNode;
  sidebarFooter?: React.ReactNode;
  homeLink?: string;
}

function resolveTitle(pathname: string, titles: Record<string, string>): string {
  if (titles[pathname]) return titles[pathname];
  if (pathname.startsWith('/parent/children/')) return 'Ребёнок';
  const match = Object.keys(titles)
    .filter((k) => pathname.startsWith(k) && k !== '/parent' && k !== '/manager' && k !== '/student' && k !== '/teacher')
    .sort((a, b) => b.length - a.length)[0];
  return match ? titles[match] : 'EduPlatform';
}

export function ShellLayout({
  roleLabel,
  subtitle,
  nav,
  titles,
  topbarActions,
  sidebarFooter,
  homeLink = '/',
}: ShellLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const title = resolveTitle(location.pathname, titles);

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="name">EduPlatform</div>
          <div className="role">
            {roleLabel} · {subtitle}
          </div>
        </div>
        {nav.map((section) => (
          <div key={section.label} className="nav-section">
            <div className="nav-label">{section.label}</div>
            {section.items.map((item) => {
              const Icon = iconMap[item.label] ?? IconLayoutDashboard;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
                >
                  <Icon size={18} />
                  {item.label}
                  {item.badge ? <span className="nav-badge">{item.badge}</span> : null}
                </NavLink>
              );
            })}
          </div>
        ))}
        {sidebarFooter ? (
          <div style={{ marginTop: 'auto' }}>
            {sidebarFooter}
            <div className="nav-section">
              <NavLink to={homeLink} className="nav-item">
                <IconArrowLeft size={18} />
                На главную
              </NavLink>
            </div>
          </div>
        ) : (
          <div className="nav-section" style={{ marginTop: 'auto', borderTop: '0.5px solid var(--color-border-tertiary)' }}>
            <NavLink to={homeLink} className="nav-item">
              <IconArrowLeft size={18} />
              На главную
            </NavLink>
          </div>
        )}
      </aside>

      <div className="main">
        <div className="topbar">
          <div className="topbar-title">{title}</div>
          <div className="topbar-actions">
            {topbarActions}
            <button type="button" className="btn" onClick={() => navigate(homeLink)}>
              <IconArrowLeft size={16} />
              Главная
            </button>
          </div>
        </div>
        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
