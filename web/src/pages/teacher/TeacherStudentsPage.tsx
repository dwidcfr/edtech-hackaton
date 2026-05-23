const students = [
  { initials: 'НЗ', name: 'Назаров З.', avBg: '#E1F5EE', avColor: '#0F6E56', group: 'Математика A', score: 97, attendance: '98%', avg: '5.0', status: 'Отлично', badge: 'badge-green' },
  { initials: 'АК', name: 'Алия К.', group: 'Математика A', score: 92, attendance: '95%', avg: '4.6', status: 'Отлично', badge: 'badge-green' },
  { initials: 'ХС', name: 'Хасанов С.', group: 'Математика A', score: 88, attendance: '88%', avg: '4.3', status: 'Хорошо', badge: 'badge-green' },
  { initials: 'СМ', name: 'Сидорова М.', group: 'Химия A', score: 54, attendance: '71%', avg: '2.8', status: 'Внимание', badge: 'badge-amber' },
  { initials: 'ИА', name: 'Иванов А.', group: 'Математика B', score: 38, attendance: '52%', avg: '2.3', status: 'Критично', badge: 'badge-red' },
];

export function TeacherStudentsPage() {
  return (
    <>
      <div className="toolbar-row">
        <select className="grade-select" defaultValue="all">
          <option value="all">Все группы</option>
          <option value="math-a">Математика A</option>
          <option value="chem-a">Химия A</option>
          <option value="math-b">Математика B</option>
        </select>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Студент</th>
              <th>Группа</th>
              <th>Скор</th>
              <th>Посещаемость</th>
              <th>Средний балл</th>
              <th>Статус</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.name}>
                <td>
                  <div className="flex-center">
                    <div
                      className="avatar"
                      style={{
                        width: 26,
                        height: 26,
                        fontSize: 10,
                        ...(s.avBg ? { background: s.avBg, color: s.avColor } : {}),
                      }}
                    >
                      {s.initials}
                    </div>
                    {s.name}
                  </div>
                </td>
                <td>{s.group}</td>
                <td style={{ fontWeight: 500, color: s.score >= 80 ? '#534AB7' : s.score >= 50 ? '#BA7517' : '#E24B4A' }}>
                  {s.score}
                </td>
                <td>{s.attendance}</td>
                <td>{s.avg}</td>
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
