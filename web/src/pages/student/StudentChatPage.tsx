const teachers = [
  { initials: 'АН', name: 'Алишер Набиев', meta: 'Математика · онлайн', online: true },
  { initials: 'ГФ', name: 'Гульнора Фазилова', meta: 'Английский · 2ч назад', bg: '#E1F5EE', color: '#0F6E56' },
  { initials: 'РА', name: 'Рустам Акбаров', meta: 'Физика · вчера', bg: '#FAEEDA', color: '#633806' },
];

const classmates = [
  { initials: 'НЗ', name: 'Назаров З.', meta: '#1 в группе · скор 97', bg: '#E1F5EE', color: '#0F6E56' },
  { initials: 'БМ', name: 'Бекзод М.', meta: '#2 в группе · скор 94' },
  { initials: 'АК', name: 'Алия К. (вы)', meta: '#3 · скор 92', me: true },
];

export function StudentChatPage() {
  return (
    <div className="two-col">
      <div className="card">
        <div className="card-title">Преподаватели</div>
        {teachers.map((t) => (
          <div key={t.name} className="rank-row" style={{ cursor: 'pointer' }}>
            <div className="avatar" style={t.bg ? { background: t.bg, color: t.color } : undefined}>
              {t.initials}
            </div>
            <div style={{ flex: 1, marginLeft: 8 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{t.name}</div>
              <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)' }}>{t.meta}</div>
            </div>
            {t.online ? <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#1D9E75' }} /> : null}
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-title">
          Одногруппники <span>Математика A · 18 чел</span>
        </div>
        {classmates.map((c) => (
          <div key={c.name} className={`rank-row${c.me ? ' rank-me' : ''}`} style={{ cursor: 'pointer' }}>
            <div className="avatar" style={c.bg ? { background: c.bg, color: c.color } : undefined}>
              {c.initials}
            </div>
            <div style={{ flex: 1, marginLeft: 8 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: c.me ? '#534AB7' : undefined }}>{c.name}</div>
              <div style={{ fontSize: 11, color: c.me ? '#534AB7' : 'var(--color-text-tertiary)' }}>{c.meta}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
