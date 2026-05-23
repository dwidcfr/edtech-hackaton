const notifications = [
  {
    unread: true,
    text: (
      <>
        Новая ачивка — <b>Огненная серия</b> за 7 дней подряд
      </>
    ),
    time: 'Сегодня · 09:14',
  },
  {
    unread: true,
    text: 'Новая оценка по математике: 5 — Квадратные уравнения',
    time: 'Сегодня · 08:30',
  },
  {
    unread: false,
    text: 'Оценка по физике: 4 — Законы Ньютона',
    time: 'Вчера · 16:30',
  },
  {
    unread: false,
    text: 'Набиев А. загрузил новый материал: Функции и графики',
    time: 'Вчера · 10:00',
  },
];

export function StudentNotificationsPage() {
  return (
    <div className="card">
      <div className="card-title">Уведомления</div>
      {notifications.map((n, i) => (
        <div key={i} className="notif-item">
          <div className={`notif-dot${n.unread ? '' : ' notif-dot-read'}`} />
          <div style={n.unread ? undefined : { color: 'var(--color-text-secondary)' }}>
            <div style={{ fontSize: 13 }}>{n.text}</div>
            <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)', marginTop: 2 }}>{n.time}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
