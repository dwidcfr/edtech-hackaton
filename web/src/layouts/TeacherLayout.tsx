import { useNavigate } from 'react-router-dom';
import { IconPlus, IconRobot } from '@tabler/icons-react';
import { ShellLayout } from '@/layouts/ShellLayout';
import { teacherNav, teacherTitles } from '@/config/navigation';

export function TeacherLayout() {
  const navigate = useNavigate();

  return (
    <ShellLayout
      roleLabel="Преподаватель"
      subtitle="Sunrise Academy"
      nav={teacherNav}
      titles={teacherTitles}
      sidebarFooter={
        <div className="profile-mini">
          <div className="avatar" style={{ width: 36, height: 36, fontSize: 12 }}>
            АН
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500 }}>Алишер Набиев</div>
            <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)' }}>Математика · 3 группы</div>
          </div>
        </div>
      }
      topbarActions={
        <>
          <button type="button" className="btn" onClick={() => navigate('/teacher/ai')}>
            <IconRobot size={16} />
            ИИ-ассистент
          </button>
          <button type="button" className="btn btn-primary" onClick={() => navigate('/teacher/journal')}>
            <IconPlus size={16} />
            Выставить оценку
          </button>
        </>
      }
    />
  );
}
