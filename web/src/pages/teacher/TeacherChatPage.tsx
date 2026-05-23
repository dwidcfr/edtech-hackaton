const students = [
  { initials: 'НЗ', name: 'Назаров З.', meta: 'Математика A · онлайн', avBg: '#E1F5EE', avColor: '#0F6E56', online: true },
  { initials: 'АК', name: 'Алия К.', meta: 'Математика A' },
  { initials: 'СМ', name: 'Сидорова М.', meta: 'Химия A', badge: 'Внимание', badgeClass: 'badge-amber' },
  { initials: 'ИА', name: 'Иванов А.', meta: 'Математика B', badge: 'Критично', badgeClass: 'badge-red' },
];

const colleagues = [
  { initials: 'ГФ', name: 'Гульнора Фазилова', meta: 'Английский · онлайн', avBg: '#E1F5EE', avColor: '#0F6E56', online: true },
  { initials: 'РА', name: 'Рустам Акбаров', meta: 'Физика', avBg: '#FAEEDA', avColor: '#633806' },
];

export function TeacherChatPage() {
  return (
    <div className="two-col">
      <div className="card">
        <div className="card-title">Студенты</div>
        {students.map((s) => (
          <div key={s.name} className="rank-row" style={{ cursor: 'pointer' }}>
            <div
              className="avatar"
              style={{
                width: 28,
                height: 28,
                fontSize: 10,
                ...(s.avBg ? { background: s.avBg, color: s.avColor } : {}),
              }}
            >
              {s.initials}
            </div>
            <div style={{ flex: 1, marginLeft: 8 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>
                {s.name}
                {s.badge ? (
                  <span className={`badge ${s.badgeClass}`} style={{ marginLeft: 4 }}>
                    {s.badge}
                  </span>
                ) : null}
              </div>
              <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)' }}>{s.meta}</div>
            </div>
            {s.online ? <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#1D9E75' }} /> : null}
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-title">Коллеги</div>
        {colleagues.map((c) => (
          <div key={c.name} className="rank-row" style={{ cursor: 'pointer' }}>
            <div
              className="avatar"
              style={{
                width: 28,
                height: 28,
                fontSize: 10,
                background: c.avBg,
                color: c.avColor,
              }}
            >
              {c.initials}
            </div>
            <div style={{ flex: 1, marginLeft: 8 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{c.name}</div>
              <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)' }}>{c.meta}</div>
            </div>
            {c.online ? <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#1D9E75' }} /> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
