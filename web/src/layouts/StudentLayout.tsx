import { useNavigate } from 'react-router-dom';
import { IconBell, IconRobot } from '@tabler/icons-react';
import { ShellLayout } from '@/layouts/ShellLayout';
import { studentNav, studentTitles } from '@/config/navigation';

export function StudentLayout() {
  const navigate = useNavigate();

  return (
    <ShellLayout
      roleLabel="Студент"
      subtitle="Sunrise Academy"
      nav={studentNav}
      titles={studentTitles}
      sidebarFooter={
        <div className="profile-mini">
          <div className="avatar" style={{ width: 36, height: 36, fontSize: 12 }}>
            АК
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500 }}>Алия Карим</div>
            <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)' }}>Математика A · Скор 92</div>
          </div>
        </div>
      }
      topbarActions={
        <>
          <button type="button" className="btn" onClick={() => navigate('/student/ai')}>
            <IconRobot size={16} />
            ИИ-ассистент
          </button>
          <button type="button" className="bell-btn" onClick={() => navigate('/student/notifications')} aria-label="Уведомления">
            <IconBell size={18} color="var(--color-text-secondary)" />
            <span className="bell-dot" />
          </button>
        </>
      }
    />
  );
}
