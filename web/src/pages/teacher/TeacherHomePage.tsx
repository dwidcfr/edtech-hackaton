import { Link } from 'react-router-dom';
import { IconAward } from '@tabler/icons-react';

const schedule = [
  {
    start: '09:00',
    end: '10:30',
    name: 'Математика A — Функции и графики',
    meta: '18 студентов · ауд. 204',
    bg: '#EEEDFE',
    color: '#3C3489',
    btnBorder: '#AFA9EC',
  },
  {
    start: '11:00',
    end: '12:30',
    name: 'Химия A — Периодическая таблица',
    meta: '16 студентов · ауд. 112',
    bg: '#E6F1FB',
    color: '#0C447C',
    btnBorder: '#85B7EB',
  },
  {
    start: '14:00',
    end: '15:30',
    name: 'Математика B — Квадратные уравнения',
    meta: '14 студентов · ауд. 204',
    bg: '#EEEDFE',
    color: '#3C3489',
    btnBorder: '#AFA9EC',
  },
];

export function TeacherHomePage() {
  return (
    <>
      <div className="profile-card">
        <div className="avatar" style={{ width: 50, height: 50, fontSize: 15 }}>
          АН
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 500 }}>Алишер Набиев</div>
          <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 2 }}>
            Математика · Химия · Sunrise Academy
          </div>
          <div style={{ display: 'flex', gap: 6, marginTop: 7 }}>
            <span className="badge badge-brand">
              <IconAward size={10} style={{ marginRight: 2 }} />
              Топ преподаватель месяца
            </span>
            <span className="badge badge-blue">3 группы · 76 студентов</span>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">
          Расписание на сегодня <span>пн, 23 мая</span>
        </div>
        {schedule.map((slot) => (
          <div key={slot.name} className="slot-schedule" style={{ background: slot.bg, color: slot.color }}>
            <div className="slot-time-block">
              <div className="slot-time">{slot.start}</div>
              <div className="slot-end">{slot.end}</div>
            </div>
            <div className="slot-divider" />
            <div className="slot-body">
              <div className="slot-name">{slot.name}</div>
              <div className="slot-meta">{slot.meta}</div>
            </div>
            <div className="slot-badge">
              <Link
                to="/teacher/attendance"
                className="btn"
                style={{ fontSize: 12, borderColor: slot.btnBorder, color: slot.color }}
              >
                Отметить посещ.
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 13, color: 'var(--color-text-tertiary)', textAlign: 'center', padding: '8px 0' }}>
        На этой неделе ещё 6 занятий —{' '}
        <Link to="/teacher/ai" className="link-brand">
          спросить ИИ о расписании
        </Link>
      </div>
    </>
  );
}
