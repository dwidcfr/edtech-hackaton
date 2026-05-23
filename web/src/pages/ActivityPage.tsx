import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { fetchDashboard, fetchChildDetail, fetchParentAchievements } from '@/api/parentApi';
import { useChildContext } from '@/context/ChildContext';
import { formatDate } from '@/lib/utils';

export function ActivityPage() {
  const { selectedChildId } = useChildContext();
  const { data: dashboard } = useQuery({ queryKey: ['dashboard'], queryFn: fetchDashboard });
  const { data: achievements } = useQuery({ queryKey: ['parent-achievements'], queryFn: fetchParentAchievements });
  const childId = selectedChildId ?? dashboard?.children[0]?.id;
  const { data: childData } = useQuery({
    queryKey: ['child', childId, 'activity'],
    queryFn: () => fetchChildDetail(childId!),
    enabled: !!childId,
  });

  return (
    <>
      <div className="page-intro">
        <h1>Геймификация</h1>
        <p>Активность детей и ваши родительские ачивки</p>
      </div>

      {childData && (
        <>
          <div className="card">
            <div className="card-title">Лента активности — {childData.child.name}</div>
            {childData.activityFeed.map((item) => (
              <div key={item.id} className="checklist-item">
                <div>
                  <p style={{ fontWeight: 500 }}>{item.title}</p>
                  <p className="text-muted">{item.description} · {item.centerName} · {formatDate(item.date)}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="card-title">Место в таблице лидеров</div>
            {childData.child.enrollments.map((e) => (
              <div key={e.centerId} className="bar-row">
                <span className="bar-label">{e.centerName}</span>
                <div className="bar-wrap">
                  <div className="bar-fill" style={{ width: `${((e.groupSize - e.groupRank + 1) / e.groupSize) * 100}%` }} />
                </div>
                <span className="bar-num">{e.groupRank}/{e.groupSize}</span>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
            {dashboard?.children.map((c) => (
              <Link key={c.id} to={`/parent/children/${c.id}`} className="btn">{c.name}</Link>
            ))}
          </div>
        </>
      )}

      <div className="card">
        <div className="card-title">Ваши ачивки</div>
        <div className="grid-3">
          {achievements?.map((a) => (
            <div key={a.id} className="card mb-0" style={{ opacity: a.earnedAt ? 1 : 0.55 }}>
              <span style={{ fontSize: 22 }}>{a.icon}</span>
              <p style={{ fontWeight: 500, marginTop: 8 }}>{a.title}</p>
              <p className="text-muted">{a.description}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
