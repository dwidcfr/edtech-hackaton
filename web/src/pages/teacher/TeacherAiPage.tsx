import { IconRobot, IconSend, IconSparkles } from '@tabler/icons-react';

export function TeacherAiPage() {
  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
        <IconRobot size={18} color="#534AB7" />
        <div style={{ fontSize: 14, fontWeight: 500 }}>ИИ-ассистент</div>
        <span style={{ fontSize: 11, color: 'var(--color-text-tertiary)', marginLeft: 4 }}>
          Работает на данных ваших групп
        </span>
      </div>

      <div className="ai-messages">
        <div className="ai-bubble">
          <IconRobot size={13} style={{ marginRight: 5, color: '#534AB7', verticalAlign: 'middle' }} />
          Привет, Алишер! Знаю все ваши группы и студентов. Могу показать расписание, статистику или найти нужного
          студента.
        </div>
        <div className="ai-msg-user">Какие занятия у меня на этой неделе?</div>
        <div className="ai-bubble">
          <IconRobot size={13} style={{ marginRight: 5, color: '#534AB7', verticalAlign: 'middle' }} />
          На этой неделе 9 занятий: Математика A — пн, ср, пт в 09:00 (ауд. 204); Химия A — вт, чт в 11:00 (ауд. 112);
          Математика B — пн, ср в 14:00 (ауд. 204).
        </div>
        <div className="ai-msg-user">У каких студентов падает успеваемость?</div>
        <div className="ai-bubble">
          <IconRobot size={13} style={{ marginRight: 5, color: '#534AB7', verticalAlign: 'middle' }} />
          3 студента в зоне риска: Иванов А. (балл 2.3, посещ. 52%) — критично; Сидорова М. (балл 2.8, снижение 3-й
          месяц); Нуров Д. (посещ. 65%). Рекомендую связаться с родителями Иванова.
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
        <button type="button" className="btn" style={{ fontSize: 12 }}>
          Статистика по группе ↗
        </button>
        <button type="button" className="btn" style={{ fontSize: 12 }}>
          Кто отстаёт ↗
        </button>
        <button type="button" className="btn" style={{ fontSize: 12 }}>
          Моё расписание ↗
        </button>
      </div>

      <div className="ai-chat">
        <IconSparkles size={15} color="#534AB7" />
        <span style={{ flex: 1, fontSize: 13, color: 'var(--color-text-tertiary)' }}>
          Спросите о группах, студентах или расписании...
        </span>
        <IconSend size={15} color="#534AB7" />
      </div>
    </div>
  );
}
