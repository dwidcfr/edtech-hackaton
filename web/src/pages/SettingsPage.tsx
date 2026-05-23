import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchDashboard, fetchPrivacySettings } from '@/api/parentApi';
import type { PrivacySettings } from '@/types';

export function SettingsPage() {
  const { data: dashboard } = useQuery({ queryKey: ['dashboard'], queryFn: fetchDashboard });
  const { data: initialPrivacy } = useQuery({ queryKey: ['privacy'], queryFn: fetchPrivacySettings });
  const [language, setLanguage] = useState<'ru' | 'en'>('ru');
  const [privacy, setPrivacy] = useState<PrivacySettings | null>(null);
  const settings = privacy ?? initialPrivacy;

  const toggle = (key: keyof PrivacySettings) => {
    if (!settings) return;
    setPrivacy({ ...settings, [key]: !settings[key] });
  };

  return (
    <>
      <div className="page-intro">
        <h1>Профиль и настройки</h1>
        {dashboard && <p>{dashboard.parent.name} · {dashboard.parent.email}</p>}
      </div>

      <div className="two-col">
        <div className="card">
          <div className="card-title">Язык</div>
          <select value={language} onChange={(e) => setLanguage(e.target.value as 'ru' | 'en')} className="form-input">
            <option value="ru">Русский</option>
            <option value="en">English</option>
          </select>
        </div>
        <div className="card">
          <div className="card-title">Дети</div>
          <ul style={{ listStyle: 'none', fontSize: 13 }}>
            {dashboard?.children.map((c) => (
              <li key={c.id} style={{ padding: '6px 0' }}>
                {c.name} — {c.enrollments.map((e) => e.centerName).join(', ')}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="card">
        <div className="card-title">Конфиденциальность и уведомления</div>
        {settings &&
          (
            [
              ['showChildInLeaderboard', 'Показывать ребёнка в таблице лидеров'],
              ['allowTeacherContact', 'Разрешить контакт от преподавателей'],
              ['emailNotifications', 'Email-уведомления'],
              ['pushNotifications', 'Push-уведомления'],
            ] as const
          ).map(([key, label]) => (
            <div key={key} className="checklist-item">
              <span className="text-sm">{label}</span>
              <button
                type="button"
                className={`btn${settings[key] ? ' btn-primary' : ''}`}
                onClick={() => toggle(key)}
              >
                {settings[key] ? 'Вкл' : 'Выкл'}
              </button>
            </div>
          ))}
      </div>
    </>
  );
}
