import { IconPlus, IconUpload } from '@tabler/icons-react';

const students = [
  { init: 'АК', name: 'Алия Карим', group: 'Математика A', att: 95, score: 92, badge: 'badge-green', status: 'Отлично' },
  { init: 'БМ', name: 'Бекзод Миров', group: 'Английский B', att: 83, score: 76, badge: 'badge-green', status: 'Хорошо' },
  { init: 'СМ', name: 'Сидорова М.', group: 'Физика C', att: 71, score: 54, badge: 'badge-amber', status: 'Внимание', warn: true },
  { init: 'ИА', name: 'Иванов А.', group: 'Химия A', att: 52, score: 38, badge: 'badge-red', status: 'Критично', crit: true },
  { init: 'НЗ', name: 'Назаров З.', group: 'Математика A', att: 88, score: 81, badge: 'badge-green', status: 'Хорошо' },
];

export function ManagerStudentsPage() {
  return (
    <>
      <div className="section-header">
        <div className="section-title">Студенты</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="btn">
            <IconUpload size={16} />
            Импорт Excel
          </button>
          <button type="button" className="btn btn-primary">
            <IconPlus size={16} />
            Добавить
          </button>
        </div>
      </div>
      <div className="card" style={{ marginBottom: 12 }}>
        <input className="form-input" style={{ maxWidth: 300 }} placeholder="Поиск по имени или группе..." />
      </div>
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Студент</th>
              <th>Группа</th>
              <th>Посещаемость</th>
              <th>Скор</th>
              <th>Статус</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.init}>
                <td>
                  <div className="flex-center">
                    <div className="avatar">{s.init}</div>
                    {s.name}
                  </div>
                </td>
                <td>{s.group}</td>
                <td>
                  <div className="flex-center">
                    <div className="progress-bar" style={{ width: 80 }}>
                      <div
                        className="progress-fill"
                        style={{
                          width: `${s.att}%`,
                          background: s.crit ? '#E24B4A' : s.warn ? '#BA7517' : undefined,
                        }}
                      />
                    </div>
                    {s.att}%
                  </div>
                </td>
                <td>
                  <div
                    className="score-ring score-ring-sm"
                    style={
                      s.crit
                        ? { borderColor: '#E24B4A', color: '#E24B4A' }
                        : s.warn
                          ? { borderColor: '#BA7517', color: '#BA7517' }
                          : undefined
                    }
                  >
                    {s.score}
                  </div>
                </td>
                <td>
                  <span className={`badge ${s.badge}`}>{s.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
