import { IconPlus, IconUpload, IconX } from '@tabler/icons-react';

export function ManagerSettingsPage() {
  return (
    <>
      <div className="section-header">
        <div className="section-title">Настройки центра</div>
        <button type="button" className="btn btn-primary">Сохранить</button>
      </div>
      <div className="two-col">
        <div className="card">
          <div className="card-title">Профиль центра</div>
          <div style={{ textAlign: 'center', marginBottom: 16 }}>
            <div style={{ width: 64, height: 64, borderRadius: 12, background: '#EEEDFE', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', fontSize: 22, fontWeight: 500, color: '#534AB7' }}>
              SA
            </div>
            <button type="button" className="btn" style={{ fontSize: 12 }}>
              <IconUpload size={14} />
              Загрузить лого
            </button>
          </div>
          <div className="form-row">
            <div className="form-label">Название центра</div>
            <input className="form-input" defaultValue="Sunrise Academy" />
          </div>
          <div className="form-row">
            <div className="form-label">Город</div>
            <input className="form-input" defaultValue="Ташкент" />
          </div>
          <div className="form-row">
            <div className="form-label">Описание</div>
            <textarea className="form-input" rows={3} style={{ resize: 'none' }} defaultValue="Учебный центр по точным и гуманитарным наукам" />
          </div>
          <div className="form-row">
            <div className="form-label">Режим работы</div>
            <input className="form-input" defaultValue="Пн–Сб, 09:00–19:00" />
          </div>
        </div>
        <div className="card">
          <div className="card-title">Предметы центра</div>
          <div style={{ marginBottom: 12 }}>
            {['Математика', 'Английский', 'Физика', 'Химия', 'История'].map((s) => (
              <span key={s} className="tag">
                <IconX size={11} style={{ cursor: 'pointer' }} />
                {s}
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <input className="form-input" style={{ flex: 1 }} placeholder="Добавить предмет..." />
            <button type="button" className="btn btn-primary">
              <IconPlus size={16} />
            </button>
          </div>
          <div className="card-title" style={{ marginTop: 20 }}>Контакты</div>
          <div className="form-row">
            <div className="form-label">Телефон</div>
            <input className="form-input" defaultValue="+998 71 123 45 67" />
          </div>
          <div className="form-row">
            <div className="form-label">Instagram</div>
            <input className="form-input" defaultValue="@sunriseacademy_uz" />
          </div>
          <div className="form-row">
            <div className="form-label">Telegram</div>
            <input className="form-input" defaultValue="@sunriseacademy" />
          </div>
        </div>
      </div>
    </>
  );
}
