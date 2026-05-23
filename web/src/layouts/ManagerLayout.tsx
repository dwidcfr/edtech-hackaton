import { useNavigate } from 'react-router-dom';
import { IconPlus, IconRobot } from '@tabler/icons-react';
import { ShellLayout } from '@/layouts/ShellLayout';
import { managerNav, managerTitles } from '@/config/navigation';

export function ManagerLayout() {
  const navigate = useNavigate();

  return (
    <ShellLayout
      roleLabel="Менеджер"
      subtitle="Sunrise Academy"
      nav={managerNav}
      titles={managerTitles}
      topbarActions={
        <>
          <button type="button" className="btn" onClick={() => navigate('/manager/ai')}>
            <IconRobot size={16} />
            ИИ-ассистент
          </button>
          <button type="button" className="btn btn-primary" onClick={() => navigate('/manager/students')}>
            <IconPlus size={16} />
            Добавить студента
          </button>
        </>
      }
    />
  );
}
