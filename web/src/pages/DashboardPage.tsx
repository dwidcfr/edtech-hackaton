import { useQuery } from '@tanstack/react-query';
import { fetchDashboard } from '@/api/parentApi';
import { ChildCard } from '@/components/children/ChildCard';
import { AlertsList } from '@/components/notifications/AlertsList';
import { GlobalStatsRow } from '@/components/stats/GlobalStatsRow';
import { useChildContext } from '@/context/ChildContext';

export function DashboardPage() {
  const { selectedChildId } = useChildContext();
  const { data, isLoading, error } = useQuery({
    queryKey: ['dashboard'],
    queryFn: fetchDashboard,
  });

  if (isLoading) return <p className="text-muted">Загрузка дашборда…</p>;
  if (error || !data) return <p style={{ color: '#E24B4A' }}>Не удалось загрузить данные</p>;

  const children = selectedChildId
    ? data.children.filter((c) => c.id === selectedChildId)
    : data.children;

  const alerts = selectedChildId
    ? data.recentAlerts.filter((a) => !a.childId || a.childId === selectedChildId)
    : data.recentAlerts;

  return (
    <>
      <div className="page-intro">
        <h1>Здравствуйте, {data.parent.name.split(' ')[0]}!</h1>
        <p>
          Сводка по {data.global.childrenCount}{' '}
          {data.global.childrenCount === 1 ? 'ребёнку' : 'детям'} и {data.global.centersCount} учебным центрам
        </p>
      </div>

      <GlobalStatsRow stats={data.global} />

      <div className="section-header" style={{ marginTop: 24 }}>
        <div className="section-title">Мои дети</div>
      </div>
      <div className="children-grid">
        {children.map((child) => (
          <ChildCard key={child.id} child={child} />
        ))}
      </div>

      <div className="two-col" style={{ marginTop: 8 }}>
        <div className="card">
          <div className="card-title">Последние уведомления</div>
          <AlertsList items={alerts.slice(0, 5)} />
        </div>
        <div className="card">
          <div className="card-title">Ваши ачивки</div>
          <div className="metric-value" style={{ color: '#534AB7' }}>{data.parent.achievementsCount}</div>
          <p className="text-sm" style={{ color: 'var(--color-text-secondary)', marginTop: 4 }}>
            достижений за вовлечённость на платформе
          </p>
        </div>
      </div>
    </>
  );
}
