import { IconRobot, IconSend, IconSparkles } from '@tabler/icons-react';

export function ManagerAiPage() {
  return (
    <>
      <div className="section-header">
        <div className="section-title">ИИ-ассистент</div>
        <span className="text-muted">Работает на данных вашего центра</span>
      </div>
      <div className="card">
        <div className="ai-messages" style={{ minHeight: 200 }}>
          <div className="ai-bubble">
            <IconRobot size={14} style={{ marginRight: 6, color: '#534AB7', verticalAlign: 'middle' }} />
            Привет! Я знаю всё о вашем центре — студенты, оценки, расписание, финансы. Спросите что угодно.
          </div>
          <div className="ai-msg-user">Кто из студентов рискует отчислиться?</div>
          <div className="ai-bubble">
            <IconRobot size={14} style={{ marginRight: 6, color: '#534AB7', verticalAlign: 'middle' }} />
            По данным системы 3 студента в зоне риска: Иванов А. (посещ. 52%, балл 2.3), Петров К. (посещ. 58%,
            балл 2.7), Сидорова М. (балл 2.8). Рекомендую связаться с родителями Иванова и Петрова в первую очередь.
          </div>
          <div className="ai-msg-user">Собери отчёт по посещаемости за май</div>
          <div className="ai-bubble">
            <IconRobot size={14} style={{ marginRight: 6, color: '#534AB7', verticalAlign: 'middle' }} />
            Средняя посещаемость за май: 87%. Лучшая группа — Химия A (91%). Проблемная — Физика C (62%). Хотите
            экспортировать в Excel или PDF?
          </div>
        </div>
        <div style={{ marginBottom: 10, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          <button type="button" className="btn" style={{ fontSize: 12 }}>Студенты с низкой посещаемостью ↗</button>
          <button type="button" className="btn" style={{ fontSize: 12 }}>Статистика по всем классам ↗</button>
          <button type="button" className="btn" style={{ fontSize: 12 }}>Как поднять скор центра ↗</button>
        </div>
        <div className="ai-chat">
          <IconSparkles size={16} color="#534AB7" />
          <input className="ai-input" placeholder="Напишите вопрос об вашем центре..." />
          <IconSend size={15} color="#534AB7" style={{ cursor: 'pointer' }} />
        </div>
      </div>
    </>
  );
}
