import type { GlobalStats } from '@/types';

export function GlobalStatsRow({ stats }: { stats: GlobalStats }) {
  return (
    <div className="metrics" style={{ gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' }}>
      <div className="metric">
        <div className="metric-label">Детей</div>
        <div className="metric-value">{stats.childrenCount}</div>
      </div>
      <div className="metric">
        <div className="metric-label">Учебных центров</div>
        <div className="metric-value">{stats.centersCount}</div>
      </div>
      <div className="metric">
        <div className="metric-label">Средний скор</div>
        <div className="metric-value">{stats.avgScore}</div>
        <div className="metric-sub">по всем детям</div>
      </div>
      <div className="metric">
        <div className="metric-label">Посещаемость</div>
        <div className="metric-value">{stats.avgAttendance}%</div>
      </div>
      <div className="metric">
        <div className="metric-label">Активность</div>
        <div className="metric-value">{stats.avgActivity}%</div>
      </div>
    </div>
  );
}
