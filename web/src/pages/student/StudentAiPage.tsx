import { IconRobot, IconSend, IconSparkles } from '@tabler/icons-react';

export function StudentAiPage() {
  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
        <IconRobot size={18} color="#534AB7" />
        <div style={{ fontSize: 14, fontWeight: 500 }}>ИИ-ассистент</div>
        <span style={{ fontSize: 11, color: 'var(--color-text-tertiary)', marginLeft: 4 }}>
          Знает программу Sunrise Academy
        </span>
      </div>

      <div className="ai-messages">
        <div className="ai-bubble">
          <IconRobot size={13} style={{ marginRight: 5, color: '#534AB7', verticalAlign: 'middle' }} />
          Привет, Алия! Могу объяснить любую тему по твоей программе, или помочь найти нужный раздел на платформе.
        </div>
        <div className="ai-msg-user">Объясни 2-й закон Ньютона, не понимаю</div>
        <div className="ai-bubble">
          <IconRobot size={13} style={{ marginRight: 5, color: '#534AB7', verticalAlign: 'middle' }} />
          F = ma — сила равна произведению массы на ускорение. Чем тяжелее предмет, тем больше силы нужно чтобы
          разогнать его с той же скоростью. В программе Акбарова это тема «Кинематика и динамика», задачи на стр.
          34–38. Разобрать конкретную задачу?
        </div>
        <div className="ai-msg-user">Покажи мои ближайшие занятия</div>
        <div className="ai-bubble">
          <IconRobot size={13} style={{ marginRight: 5, color: '#534AB7', verticalAlign: 'middle' }} />
          Сегодня три занятия: Математика в 09:00 (ауд. 204), Английский в 11:00 (ауд. 101) и Физика в 14:00 (ауд.
          305). Хочешь открою полное расписание?
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
        <button type="button" className="btn" style={{ fontSize: 12 }}>
          Объясни тему ↗
        </button>
        <button type="button" className="btn" style={{ fontSize: 12 }}>
          Как поднять скор ↗
        </button>
        <button type="button" className="btn" style={{ fontSize: 12 }}>
          Моё расписание ↗
        </button>
      </div>

      <div className="ai-chat">
        <IconSparkles size={15} color="#534AB7" />
        <span style={{ flex: 1, fontSize: 13, color: 'var(--color-text-tertiary)' }}>
          Спроси что угодно по учёбе или платформе...
        </span>
        <IconSend size={15} color="#534AB7" />
      </div>
    </div>
  );
}
