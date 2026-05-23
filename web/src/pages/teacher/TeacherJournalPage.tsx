import { IconDownload } from '@tabler/icons-react';

const gradeRows = [
  { initials: 'НЗ', name: 'Назаров З.', avBg: '#E1F5EE', avColor: '#0F6E56', grades: ['5', '5', '5'], avg: '5.0', avgColor: '#1D9E75' },
  { initials: 'АК', name: 'Алия К.', grades: ['5', '5', '4'], avg: '4.7', avgColor: '#1D9E75' },
  { initials: 'БМ', name: 'Бекзод М.', grades: ['4', '5', '4'], avg: '4.3', avgColor: undefined },
  { initials: 'СМ', name: 'Сидорова М.', grades: ['3', '3', '3'], avg: '3.0', avgColor: '#BA7517' },
  { initials: 'ИА', name: 'Иванов А.', grades: ['2', '3', '2'], avg: '2.3', avgColor: '#E24B4A' },
];

const gradeBadge: Record<string, string> = {
  '5': 'badge-green',
  '4': 'badge-green',
  '3': 'badge-amber',
  '2': 'badge-red',
};

export function TeacherJournalPage() {
  return (
    <>
      <div className="toolbar-row">
        <select className="grade-select" defaultValue="math-a">
          <option value="math-a">Математика A</option>
          <option value="chem-a">Химия A</option>
          <option value="math-b">Математика B</option>
        </select>
        <select className="grade-select" defaultValue="may">
          <option value="may">Май 2026</option>
          <option value="apr">Апрель 2026</option>
        </select>
        <button type="button" className="btn">
          <IconDownload size={16} />
          Экспорт
        </button>
      </div>

      <div className="card">
        <div className="card-title">
          Статистика группы <span>Математика A</span>
        </div>
        <div className="grid-3">
          <div className="metric">
            <div className="metric-label">Средний балл</div>
            <div className="metric-value">4.4</div>
          </div>
          <div className="metric">
            <div className="metric-label">Отличников</div>
            <div className="metric-value">
              8 <span style={{ fontSize: 13, fontWeight: 400, color: 'var(--color-text-tertiary)' }}>из 18</span>
            </div>
          </div>
          <div className="metric">
            <div className="metric-label">Нуждаются в помощи</div>
            <div className="metric-value" style={{ color: '#E24B4A' }}>
              2
            </div>
          </div>
        </div>
        <div style={{ marginTop: 14 }}>
          <div className="bar-row">
            <span className="bar-label">Пятёрок</span>
            <div className="bar-wrap">
              <div className="bar-fill" style={{ width: '55%' }} />
            </div>
            <span className="bar-num">55%</span>
          </div>
          <div className="bar-row">
            <span className="bar-label">Четвёрок</span>
            <div className="bar-wrap">
              <div className="bar-fill" style={{ width: '28%', background: '#1D9E75' }} />
            </div>
            <span className="bar-num">28%</span>
          </div>
          <div className="bar-row">
            <span className="bar-label">Троек</span>
            <div className="bar-wrap">
              <div className="bar-fill" style={{ width: '12%', background: '#BA7517' }} />
            </div>
            <span className="bar-num">12%</span>
          </div>
          <div className="bar-row">
            <span className="bar-label">Двоек</span>
            <div className="bar-wrap">
              <div className="bar-fill" style={{ width: '5%', background: '#E24B4A' }} />
            </div>
            <span className="bar-num">5%</span>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">Журнал оценок · Математика A</div>
        <table className="table">
          <thead>
            <tr>
              <th>Студент</th>
              <th>20.05</th>
              <th>12.05</th>
              <th>05.05</th>
              <th>Средний</th>
              <th>Выставить</th>
            </tr>
          </thead>
          <tbody>
            {gradeRows.map((row) => (
              <tr key={row.name}>
                <td>
                  <div className="flex-center">
                    <div
                      className="avatar"
                      style={{
                        width: 26,
                        height: 26,
                        fontSize: 10,
                        ...(row.avBg ? { background: row.avBg, color: row.avColor } : {}),
                      }}
                    >
                      {row.initials}
                    </div>
                    {row.name}
                  </div>
                </td>
                {row.grades.map((g, i) => (
                  <td key={i}>
                    <span className={`badge ${gradeBadge[g]}`}>{g}</span>
                  </td>
                ))}
                <td style={{ fontWeight: 500, ...(row.avgColor ? { color: row.avgColor } : {}) }}>{row.avg}</td>
                <td>
                  <select className="grade-select" defaultValue="">
                    <option value="">—</option>
                    <option value="5">5</option>
                    <option value="4">4</option>
                    <option value="3">3</option>
                    <option value="2">2</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
