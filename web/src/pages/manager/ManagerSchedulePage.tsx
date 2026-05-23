import { IconPlus } from '@tabler/icons-react';

const days = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница'];

const cells = [
  { cls: 'schedule-purple', time: '09:00', group: 'Математика A', teacher: 'Набиев' },
  { cls: 'schedule-green', time: '09:00', group: 'Английский B', teacher: 'Фазилова' },
  { cls: 'schedule-purple', time: '09:00', group: 'Математика A', teacher: 'Набиев' },
  { cls: 'schedule-green', time: '09:00', group: 'Английский B', teacher: 'Фазилова' },
  { cls: 'schedule-amber', time: '09:00', group: 'Физика C', teacher: 'Акбаров' },
  { cls: 'schedule-green', time: '11:00', group: 'Химия A', teacher: 'Набиев' },
  { cls: 'schedule-purple', time: '11:00', group: 'Математика A', teacher: 'Набиев' },
  { cls: 'schedule-amber', time: '11:00', group: 'Физика C', teacher: 'Акбаров' },
  { cls: 'schedule-green', time: '11:00', group: 'Химия A', teacher: 'Набиев' },
  { cls: 'schedule-purple', time: '11:00', group: 'Математика A', teacher: 'Набиев' },
];

export function ManagerSchedulePage() {
  return (
    <>
      <div className="section-header">
        <div className="section-title">Расписание</div>
        <button type="button" className="btn btn-primary">
          <IconPlus size={16} />
          Добавить занятие
        </button>
      </div>
      <div className="card">
        <div className="grid-5">
          {days.map((d) => (
            <div key={d} style={{ fontWeight: 500, padding: 8, color: 'var(--color-text-secondary)' }}>
              {d}
            </div>
          ))}
          {cells.map((c, i) => (
            <div key={i} className={`schedule-cell ${c.cls}`}>
              <div style={{ fontWeight: 500 }}>{c.time}</div>
              <div>{c.group}</div>
              <div style={{ color: c.cls === 'schedule-purple' ? '#534AB7' : undefined }}>{c.teacher}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
