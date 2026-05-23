import { IconPlus } from '@tabler/icons-react';

const groups = [
  { name: 'Математика A', subject: 'Математика', teacher: 'Алишер Набиев', students: 18, score: 85, badge: 'badge-green' },
  { name: 'Английский B', subject: 'Английский', teacher: 'Гульнора Фазилова', students: 14, score: 73, badge: 'badge-green' },
  { name: 'Физика C', subject: 'Физика', teacher: 'Рустам Акбаров', students: 11, score: 61, badge: 'badge-amber', warn: true },
  { name: 'Химия A', subject: 'Химия', teacher: 'Алишер Набиев', students: 16, score: 79, badge: 'badge-green' },
];

export function ManagerGroupsPage() {
  return (
    <>
      <div className="section-header">
        <div className="section-title">Группы</div>
        <button type="button" className="btn btn-primary">
          <IconPlus size={16} />
          Создать группу
        </button>
      </div>
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Группа</th>
              <th>Предмет</th>
              <th>Преподаватель</th>
              <th>Студентов</th>
              <th>Средний скор</th>
              <th>Статус</th>
            </tr>
          </thead>
          <tbody>
            {groups.map((g) => (
              <tr key={g.name}>
                <td style={{ fontWeight: 500 }}>{g.name}</td>
                <td>{g.subject}</td>
                <td>{g.teacher}</td>
                <td>{g.students}</td>
                <td>
                  <div className="progress-bar" style={{ width: 80, display: 'inline-block', verticalAlign: 'middle', marginRight: 6 }}>
                    <div className="progress-fill" style={{ width: `${g.score}%`, background: g.warn ? '#BA7517' : undefined }} />
                  </div>
                  {g.score}
                </td>
                <td>
                  <span className={`badge ${g.badge}`}>{g.badge === 'badge-amber' ? 'Внимание' : 'Активна'}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
