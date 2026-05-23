import { Link } from 'react-router-dom';
import { trendLabel } from '@/lib/utils';
import type { ChildSummary } from '@/types';

interface ChildCardProps {
  child: ChildSummary;
}

export function ChildCard({ child }: ChildCardProps) {
  const centersLabel =
    child.enrollments.length === 1
      ? child.enrollments[0].centerName
      : `${child.enrollments.length} учебных центра`;

  return (
    <article className="card mb-0">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
        <div>
          <h3 style={{ fontSize: 14, fontWeight: 500 }}>{child.name}</h3>
          <p className="text-muted">{child.age} лет · {centersLabel}</p>
        </div>
        <div className="score-ring score-ring-sm">{child.aggregated.score}</div>
      </div>

      <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        <span className={`badge ${child.trend === 'down' ? 'badge-red' : child.trend === 'up' ? 'badge-green' : 'badge-amber'}`}>
          {trendLabel(child.trend)}
        </span>
        {child.enrollments.map((e) => (
          <span key={e.centerId} className="tag">{e.centerName}</span>
        ))}
      </div>

      <div style={{ marginTop: 14 }}>
        {[
          ['Посещаемость', child.aggregated.attendance],
          ['Активность', child.aggregated.activity],
        ].map(([label, val]) => (
          <div key={label as string} className="bar-row">
            <span className="bar-label">{label}</span>
            <div className="bar-wrap">
              <div className="bar-fill" style={{ width: `${val}%` }} />
            </div>
            <span className="bar-num">{val}%</span>
          </div>
        ))}
        <div className="bar-row" style={{ marginBottom: 0 }}>
          <span className="bar-label">Оценки</span>
          <div className="bar-wrap">
            <div className="bar-fill" style={{ width: `${(child.aggregated.gradesAvg / 5) * 100}%` }} />
          </div>
          <span className="bar-num">{child.aggregated.gradesAvg.toFixed(1)}</span>
        </div>
      </div>

      <Link to={`/parent/children/${child.id}`} className="btn btn-primary" style={{ marginTop: 16, width: '100%', justifyContent: 'center' }}>
        Подробнее
      </Link>
    </article>
  );
}
