import { Link } from 'react-router-dom';
import {
  IconAtom,
  IconFlame,
  IconFlask,
  IconLanguage,
  IconMathFunction,
  IconTrophy,
} from '@tabler/icons-react';

const subjects = [
  { name: 'Математика', teacher: 'Набиев А. · Математика A', grade: '4.6', badge: 'Отл', badgeClass: 'badge-green', color: '#534AB7', bg: '#EEEDFE', Icon: IconMathFunction },
  { name: 'Английский', teacher: 'Фазилова Г. · Английский B', grade: '4.2', badge: 'Отл', badgeClass: 'badge-green', color: '#1D9E75', bg: '#E1F5EE', Icon: IconLanguage },
  { name: 'Физика', teacher: 'Акбаров Р. · Физика C', grade: '3.8', badge: 'Хор', badgeClass: 'badge-amber', color: '#BA7517', bg: '#FAEEDA', Icon: IconAtom },
  { name: 'Химия', teacher: 'Набиев А. · Химия A', grade: '4.4', badge: 'Отл', badgeClass: 'badge-green', color: '#185FA5', bg: '#E6F1FB', Icon: IconFlask },
];

const todaySlots = [
  { time: '09:00 – 10:30', name: 'Математика — Функции и графики', teacher: 'Набиев А. · ауд. 204', bg: '#EEEDFE', color: '#3C3489' },
  { time: '11:00 – 12:30', name: 'Английский — Present Perfect', teacher: 'Фазилова Г. · ауд. 101', bg: '#E1F5EE', color: '#085041' },
  { time: '14:00 – 15:30', name: 'Физика — Законы Ньютона', teacher: 'Акбаров Р. · ауд. 305', bg: '#FAEEDA', color: '#633806' },
];

const recentGrades = [
  ['Математика', 'Квадратные ур-я', '20.05', '5', 'badge-green'],
  ['Английский', 'Past Simple тест', '18.05', '5', 'badge-green'],
  ['Физика', 'Законы Ньютона', '16.05', '4', 'badge-amber'],
  ['Химия', 'Периодич. таблица', '14.05', '5', 'badge-green'],
  ['Физика', 'Кинематика', '09.05', '3', 'badge-red'],
];

const rankRows = [
  { rank: 'trophy', name: 'Назаров З.', initials: 'НЗ', avBg: '#E1F5EE', avColor: '#0F6E56', score: 97, me: false },
  { rank: '2', name: 'Бекзод М.', initials: 'БМ', score: 94, me: false },
  { rank: '3', name: 'Алия К. (вы)', initials: 'АК', score: 92, me: true },
  { rank: '4', name: 'Хасанов С.', initials: 'ХС', score: 88, me: false, muted: true },
  { rank: '5', name: 'Рахимов Д.', initials: 'РД', score: 83, me: false, muted: true },
];

export function StudentHomePage() {
  return (
    <>
      <div className="profile-card">
        <div className="avatar" style={{ width: 50, height: 50, fontSize: 15 }}>
          АК
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 500 }}>Алия Карим</div>
          <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 2 }}>
            Математика A · Sunrise Academy
          </div>
          <div style={{ display: 'flex', gap: 6, marginTop: 7 }}>
            <span className="badge badge-brand">#3 в группе</span>
            <span className="badge badge-green">
              <IconFlame size={10} style={{ marginRight: 2 }} />
              7 дней подряд
            </span>
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div className="score-ring">92</div>
          <div style={{ fontSize: 10, color: 'var(--color-text-tertiary)', marginTop: 3 }}>мой скор</div>
        </div>
      </div>

      <div className="two-col">
        <div>
          <div className="card">
            <div className="card-title">
              Мои предметы <span>средний балл</span>
            </div>
            {subjects.map((s) => (
              <div key={s.name} className="subject-row">
                <div className="subject-icon" style={{ background: s.bg }}>
                  <s.Icon size={18} color={s.color} />
                </div>
                <div>
                  <div className="subject-name">{s.name}</div>
                  <div className="subject-teacher">{s.teacher}</div>
                </div>
                <div className="subject-grade" style={{ color: s.color }}>
                  {s.grade}
                </div>
                <span className={`badge ${s.badgeClass}`}>{s.badge}</span>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="card-title">
              Сегодня <span>пн, 23 мая</span>
            </div>
            {todaySlots.map((slot) => (
              <div key={slot.name} className="slot" style={{ background: slot.bg, color: slot.color }}>
                <div className="slot-time">{slot.time}</div>
                <div className="slot-name">{slot.name}</div>
                <div className="slot-teacher">{slot.teacher}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="card">
            <div className="card-title">
              Последние оценки{' '}
              <Link to="/student/grades" className="link-brand">
                все →
              </Link>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Предмет</th>
                  <th>Тема</th>
                  <th>Дата</th>
                  <th>Балл</th>
                </tr>
              </thead>
              <tbody>
                {recentGrades.map(([subject, topic, date, score, badgeClass]) => (
                  <tr key={`${subject}-${date}`}>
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
              Рейтинг группы <span>Математика A · 18 чел</span>
            </div>
            {rankRows.map((row) => (
              <div key={row.name} className={`rank-row${row.me ? ' rank-me' : ''}`}>
                <div
                  style={{
                    width: 20,
                    fontSize: 12,
                    fontWeight: 500,
                    color: row.rank === 'trophy' ? '#BA7517' : row.me ? '#534AB7' : 'var(--color-text-tertiary)',
                    textAlign: 'center',
                  }}
                >
                  {row.rank === 'trophy' ? <IconTrophy size={13} /> : row.rank}
                </div>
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
                <div style={{ flex: 1, marginLeft: 8, fontSize: 13, fontWeight: row.me ? 500 : 400, color: row.me ? '#534AB7' : undefined }}>
                  {row.name}
                </div>
                <div className={`score-pill${row.me ? '' : ' score-pill-neutral'}`} style={row.muted ? { color: 'var(--color-text-secondary)' } : undefined}>
                  {row.score}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
