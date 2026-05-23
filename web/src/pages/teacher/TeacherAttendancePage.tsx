import { useState } from 'react';
import { IconCheck, IconX } from '@tabler/icons-react';

type AttendanceStatus = 'present' | 'absent' | null;

const students = [
  { id: 'nz', initials: 'НЗ', name: 'Назаров З.', avBg: '#E1F5EE', avColor: '#0F6E56', initial: 'present' as AttendanceStatus, monthPct: '98%' },
  { id: 'ak', initials: 'АК', name: 'Алия К.', initial: 'present' as AttendanceStatus, monthPct: '95%' },
  { id: 'bm', initials: 'БМ', name: 'Бекзод М.', initial: 'present' as AttendanceStatus, monthPct: '92%' },
  { id: 'sm', initials: 'СМ', name: 'Сидорова М.', initial: 'absent' as AttendanceStatus, monthPct: '71%' },
  { id: 'ia', initials: 'ИА', name: 'Иванов А.', initial: 'absent' as AttendanceStatus, monthPct: '52%' },
];

export function TeacherAttendancePage() {
  const [attendance, setAttendance] = useState<Record<string, AttendanceStatus>>(
    Object.fromEntries(students.map((s) => [s.id, s.initial])),
  );

  function setStatus(id: string, status: AttendanceStatus) {
    setAttendance((prev) => ({ ...prev, [id]: status }));
  }

  return (
    <>
      <div className="toolbar-row">
        <select className="grade-select" defaultValue="math-a">
          <option value="math-a">Математика A</option>
          <option value="chem-a">Химия A</option>
          <option value="math-b">Математика B</option>
        </select>
        <select className="grade-select" defaultValue="today">
          <option value="today">23.05.2026 (сегодня)</option>
          <option value="21">21.05.2026</option>
          <option value="19">19.05.2026</option>
        </select>
        <button type="button" className="btn btn-primary">
          <IconCheck size={16} />
          Сохранить
        </button>
      </div>

      <div className="card">
        <div className="card-title">Посещаемость · Математика A · 23 мая</div>
        <table className="table">
          <thead>
            <tr>
              <th>Студент</th>
              <th>Присутствие</th>
              <th>Посещ. за месяц</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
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
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      type="button"
                      className={`attend-btn${attendance[s.id] === 'present' ? ' present' : ''}`}
                      onClick={() => setStatus(s.id, 'present')}
                      aria-label="Присутствует"
                    >
                      <IconCheck size={13} />
                    </button>
                    <button
                      type="button"
                      className={`attend-btn${attendance[s.id] === 'absent' ? ' absent' : ''}`}
                      onClick={() => setStatus(s.id, 'absent')}
                      aria-label="Отсутствует"
                    >
                      <IconX size={13} />
                    </button>
                  </div>
                </td>
                <td>{s.monthPct}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
