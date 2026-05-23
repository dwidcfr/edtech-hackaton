import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { fetchChildDetail } from '@/api/parentApi';
import { GradesChart } from '@/components/charts/GradesChart';
import { trendLabel } from '@/lib/utils';

export function ChildDetailPage() {
  const { childId } = useParams<{ childId: string }>();
  const { data, isLoading } = useQuery({
    queryKey: ['child', childId],
    queryFn: () => fetchChildDetail(childId!),
    enabled: !!childId,
  });

  if (isLoading) return <p className="text-muted">Загрузка…</p>;
  if (!data) {
    return (
      <p>
        Ребёнок не найден. <Link to="/parent">На дашборд</Link>
      </p>
    );
  }

  const { child } = data;
  const trendBadge =
    child.trend === 'down' ? 'badge-red' : child.trend === 'up' ? 'badge-green' : 'badge-amber';

  return (
    <>
      <div className="section-header">
        <div>
          <Link to="/parent" className="text-muted" style={{ textDecoration: 'none' }}>← Дашборд</Link>
          <div className="section-title" style={{ marginTop: 8 }}>{child.name}</div>
          <p className="text-muted">{child.age} лет · скор {child.aggregated.score}</p>
        </div>
        <span className={`badge ${trendBadge}`}>{trendLabel(child.trend)}</span>
      </div>

      <div className="card">
        <div className="card-title">Динамика оценок <span>сравнение с группой</span></div>
        <GradesChart data={data.gradeHistory} />
      </div>

      <div className="two-col">
        <div className="card">
          <div className="card-title">По учебным центрам</div>
          {child.enrollments.map((e) => (
            <div key={e.centerId} style={{ padding: '12px 0', borderBottom: '0.5px solid var(--color-border-tertiary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontWeight: 500 }}>{e.centerName}</p>
                  <p className="text-muted">{e.groupName}</p>
                </div>
                <span className="score-ring score-ring-sm">{e.metrics.score}</span>
              </div>
              <p className="text-sm" style={{ marginTop: 6 }}>
                Место в группе: <strong>{e.groupRank}</strong> из {e.groupSize}
              </p>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-title">Прогресс по курсам</div>
          {data.courses.map((course) => (
            <div key={course.id} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                <span>{course.name} · {course.centerName}</span>
                <span>{course.progressPercent}%</span>
              </div>
              <div className="progress-bar" style={{ marginTop: 6 }}>
                <div className="progress-fill" style={{ width: `${course.progressPercent}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {data.behindSubjects.length > 0 && (
        <div className="card">
          <div className="card-title">Отставание</div>
          <ul style={{ paddingLeft: 16, color: '#854F0B' }}>
            {data.behindSubjects.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="card">
        <div className="card-title">Ачивки</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {data.achievements.map((a) => (
            <span key={a.id} className="tag">{a.icon} {a.title}</span>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-title">Написать учителю или менеджеру</div>
        {data.teachers.map((t) => (
          <div key={t.id} className="checklist-item">
            <div>
              <p style={{ fontWeight: 500 }}>{t.name}</p>
              <p className="text-muted">
                {t.role === 'teacher' ? 'Преподаватель' : 'Менеджер'}
                {t.subject && ` · ${t.subject}`} · {t.centerName}
              </p>
            </div>
            <a href={`mailto:${t.email}`} className="btn btn-primary">Написать</a>
          </div>
        ))}
      </div>
    </>
  );
}
