import { useQuery } from '@tanstack/react-query';
import { fetchDashboard, fetchChildDetail } from '@/api/parentApi';
import { useChildContext } from '@/context/ChildContext';
import { DAY_NAMES, formatDate } from '@/lib/utils';

const statusLabel = {
  present: 'Присутствовал',
  absent: 'Пропуск',
  late: 'Опоздание',
  excused: 'Уважительная',
};

const statusBadge = {
  present: 'badge-green',
  absent: 'badge-red',
  late: 'badge-amber',
  excused: 'badge-blue',
};

export function SchedulePage() {
  const { selectedChildId } = useChildContext();
  const { data: dashboard } = useQuery({ queryKey: ['dashboard'], queryFn: fetchDashboard });
  const childId = selectedChildId ?? dashboard?.children[0]?.id;
  const { data } = useQuery({
    queryKey: ['child', childId, 'schedule'],
    queryFn: () => fetchChildDetail(childId!),
    enabled: !!childId,
  });

  if (!data) return <p className="text-muted">Загрузка…</p>;

  return (
    <>
      <div className="page-intro">
        <h1>Расписание и посещаемость</h1>
        <p>{data.child.name}</p>
      </div>

      <div className="card">
        <div className="card-title">Расписание занятий</div>
        <table className="table">
          <thead>
            <tr>
              <th>День</th>
              <th>Время</th>
              <th>Предмет</th>
              <th>Преподаватель</th>
              <th>Центр</th>
            </tr>
          </thead>
          <tbody>
            {data.schedule.map((s) => (
              <tr key={s.id}>
                <td>{DAY_NAMES[s.dayOfWeek]}</td>
                <td>{s.startTime}–{s.endTime}</td>
                <td>{s.subject}</td>
                <td>{s.teacher}</td>
                <td className="text-muted">{s.centerName}{s.room && ` · каб. ${s.room}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="two-col">
        <div className="card">
          <div className="card-title">Журнал посещаемости</div>
          <p className="text-sm" style={{ marginBottom: 12 }}>
            Присутствие: <strong>{data.child.aggregated.attendance}%</strong>
          </p>
          {data.attendanceLog.map((a) => (
            <div key={a.id} className="checklist-item">
              <div>
                <p style={{ fontWeight: 500 }}>{a.subject}</p>
                <p className="text-muted">{formatDate(a.date)} · {a.centerName}</p>
              </div>
              <span className={`badge ${statusBadge[a.status]}`}>{statusLabel[a.status]}</span>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-title">Экзамены и дедлайны</div>
          {data.upcoming.map((u) => (
            <div key={u.id} style={{ padding: '10px 0', borderBottom: '0.5px solid var(--color-border-tertiary)' }}>
              <p style={{ fontWeight: 500 }}>{u.title}</p>
              <p className="text-muted">
                {formatDate(u.date)} · {u.centerName}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
