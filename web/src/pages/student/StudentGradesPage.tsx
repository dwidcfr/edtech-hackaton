const grades = [
  ['Математика', 'Квадратные уравнения', '20.05', '5', 'badge-green'],
  ['Английский', 'Past Simple — тест', '18.05', '5', 'badge-green'],
  ['Физика', 'Законы Ньютона', '16.05', '4', 'badge-amber'],
  ['Химия', 'Периодическая таблица', '14.05', '5', 'badge-green'],
  ['Математика', 'Функции и графики', '12.05', '5', 'badge-green'],
  ['Физика', 'Кинематика', '09.05', '3', 'badge-red'],
  ['Английский', 'Топик My Future', '07.05', '4', 'badge-green'],
  ['Химия', 'Типы химических реакций', '05.05', '5', 'badge-green'],
];

const subjectBars = [
  ['Математика', 92, '#534AB7', '4.6'],
  ['Английский', 84, '#1D9E75', '4.2'],
  ['Физика', 64, '#BA7517', '3.8'],
  ['Химия', 88, '#534AB7', '4.4'],
];

const attendanceDays = [
  { day: 1, present: true },
  { day: 2, present: true },
  { day: 5, present: true },
  { day: 7, present: false },
  { day: 8, present: true },
  { day: 9, present: true },
  { day: 12, present: true },
  { day: 13, present: true },
  { day: 14, present: true },
  { day: 15, present: true },
  { day: 19, present: true },
  { day: 20, present: true },
  { day: 22, present: true },
];

export function StudentGradesPage() {
  return (
    <>
      <div className="card" style={{ marginBottom: 12 }}>
        <div className="card-title">Успеваемость по предметам</div>
        {subjectBars.map(([label, pct, color, num]) => (
          <div key={label as string} className="bar-row">
            <span className="bar-label">{label}</span>
            <div className="bar-wrap">
              <div className="bar-fill" style={{ width: `${pct}%`, background: color as string }} />
            </div>
            <span className="bar-num">{num}</span>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-title">
          Все оценки <span>май 2026</span>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Предмет</th>
              <th>Тема занятия</th>
              <th>Дата</th>
              <th>Оценка</th>
            </tr>
          </thead>
          <tbody>
            {grades.map(([subject, topic, date, score, badgeClass]) => (
              <tr key={`${subject}-${date}-${topic}`}>
                <td>{subject}</td>
                <td>{topic}</td>
                <td>{date}</td>
                <td>
                  <span className={`badge ${badgeClass}`}>{score}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <div className="card-title">
          Посещаемость <span>этот месяц · 95%</span>
        </div>
        <div className="attendance-grid">
          {attendanceDays.map(({ day, present }) => (
            <div key={day} className={`attendance-day ${present ? 'attendance-present' : 'attendance-absent'}`}>
              {day}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 14, marginTop: 8, fontSize: 12, color: 'var(--color-text-tertiary)' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 9, height: 9, borderRadius: 2, background: '#E1F5EE', border: '0.5px solid #1D9E75' }} />
            Присутствовал
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 9, height: 9, borderRadius: 2, background: '#FCEBEB', border: '0.5px solid #E24B4A' }} />
            Пропустил
          </span>
        </div>
      </div>
    </>
  );
}
