import { IconPlus, IconTrophy } from '@tabler/icons-react';

const teachers = [
  { init: 'АН', name: 'Алишер Набиев', subject: 'Математика', groups: 3, students: 42, badge: 'badge-green', status: 'Активен', trophy: true },
  { init: 'ГФ', name: 'Гульнора Фазилова', subject: 'Английский', groups: 2, students: 28, badge: 'badge-green', status: 'Активна' },
  { init: 'РА', name: 'Рустам Акбаров', subject: 'Физика', groups: 2, students: 31, badge: 'badge-amber', status: 'Замещение' },
];

export function ManagerTeachersPage() {
  return (
    <>
      <div className="section-header">
        <div className="section-title">Преподаватели</div>
        <button type="button" className="btn btn-primary">
          <IconPlus size={16} />
          Добавить
        </button>
      </div>
      <div className="grid-3">
        {teachers.map((t) => (
          <div key={t.init} className="card mb-0">
            <div className="flex-center" style={{ marginBottom: 12 }}>
              <div className="avatar avatar-lg">{t.init}</div>
              <div>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{t.name}</div>
                <div className="text-muted">{t.subject}</div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 8 }}>
              <span>Групп</span>
              <span style={{ fontWeight: 500, color: 'var(--color-text-primary)' }}>{t.groups}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 10 }}>
              <span>Студентов</span>
              <span style={{ fontWeight: 500, color: 'var(--color-text-primary)' }}>{t.students}</span>
            </div>
            <span className={`badge ${t.badge}`}>{t.status}</span>
            {t.trophy && (
              <div style={{ marginTop: 10 }}>
                <span style={{ fontSize: 11, background: '#EEEDFE', color: '#534AB7', padding: '3px 8px', borderRadius: 20, fontWeight: 500 }}>
                  <IconTrophy size={11} style={{ verticalAlign: 'middle' }} /> Топ месяца
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
