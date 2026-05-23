import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { fetchDashboard } from '@/api/parentApi';
import { AlertsList } from '@/components/notifications/AlertsList';
import { useChildContext } from '@/context/ChildContext';

export function NotificationsPage() {
  const { selectedChildId } = useChildContext();
  const { data, isLoading } = useQuery({ queryKey: ['dashboard'], queryFn: fetchDashboard });

  if (isLoading || !data) return <p className="text-muted">Загрузка…</p>;

  const items = selectedChildId
    ? data.recentAlerts.filter((a) => !a.childId || a.childId === selectedChildId)
    : data.recentAlerts;

  return (
    <>
      <div className="page-intro">
        <h1>Уведомления</h1>
        <p>Оценки, пропуски, ачивки, оплаты и события</p>
      </div>
      <div className="card">
        <AlertsList items={items} />
      </div>
      <div className="card">
        <p className="text-sm">
          Настройки push и email — в <Link to="/parent/settings">настройках</Link>.
        </p>
      </div>
    </>
  );
}
