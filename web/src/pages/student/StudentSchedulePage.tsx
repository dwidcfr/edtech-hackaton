const weekSchedule = [
  { day: 'Пн', time: '09:00', subject: 'Математика', teacher: 'Набиев А.', cls: 'schedule-purple' },
  { day: 'Вт', time: '09:00', subject: 'Английский', teacher: 'Фазилова Г.', cls: 'schedule-green' },
  { day: 'Ср', time: '09:00', subject: 'Математика', teacher: 'Набиев А.', cls: 'schedule-purple' },
  { day: 'Чт', time: '09:00', subject: 'Английский', teacher: 'Фазилова Г.', cls: 'schedule-green' },
  { day: 'Пт', time: '09:00', subject: 'Физика', teacher: 'Акбаров Р.', cls: 'schedule-amber' },
  { day: 'Пн', time: '11:00', subject: 'Физика', teacher: 'Акбаров Р.', cls: 'schedule-amber' },
  { day: 'Вт', time: '11:00', subject: 'Химия', teacher: 'Набиев А.', cls: 'schedule-blue' },
  { day: 'Ср', time: '11:00', subject: 'Физика', teacher: 'Акбаров Р.', cls: 'schedule-amber' },
  { day: 'Чт', time: '11:00', subject: 'Химия', teacher: 'Набиев А.', cls: 'schedule-blue' },
  { day: 'Пт', time: '11:00', subject: 'Математика', teacher: 'Набиев А.', cls: 'schedule-purple' },
];

export function StudentSchedulePage() {
  return (
    <div className="card">
      <div className="card-title">
        Расписание на неделю <span>23–27 мая</span>
      </div>
      <div className="grid-5">
        {['Пн', 'Вт', 'Ср', 'Чт', 'Пт'].map((day) => (
          <div key={day} style={{ fontWeight: 500, padding: '6px 0', color: 'var(--color-text-secondary)' }}>
            {day}
          </div>
        ))}
        {weekSchedule.map((cell, i) => (
          <div key={i} className={`schedule-cell ${cell.cls}`}>
            <div style={{ fontWeight: 500, fontSize: 11 }}>{cell.time}</div>
            <div>{cell.subject}</div>
            <div style={{ fontSize: 10, opacity: 0.7 }}>{cell.teacher}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
