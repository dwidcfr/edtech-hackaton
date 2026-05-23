import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  IconArrowDown,
  IconArrowUp,
  IconCheck,
  IconRobot,
  IconSend,
  IconSparkles,
  IconTrophy,
} from '@tabler/icons-react';

const onboardSteps = [
  { id: 1, label: 'Добавь предметы', done: true },
  { id: 2, label: 'Добавь преподавателей', done: true },
  { id: 3, label: 'Создай группы', done: true },
  { id: 4, label: 'Добавь студентов через Excel', done: false },
  { id: 5, label: 'Настрой расписание', done: false },
];

export function ManagerDashboardPage() {
  const navigate = useNavigate();
  const [steps, setSteps] = useState(onboardSteps);

  const toggleStep = (id: number) => {
    setSteps((prev) => prev.map((s) => (s.id === id ? { ...s, done: !s.done } : s)));
  };

  const doneCount = steps.filter((s) => s.done).length;

  return (
    <>
      <div className="metrics">
        <div className="metric">
          <div className="metric-label">Студентов всего</div>
          <div className="metric-value">142</div>
          <div className="metric-sub metric-up">
            <IconArrowUp size={11} style={{ display: 'inline' }} /> +8 за месяц
          </div>
        </div>
        <div className="metric">
          <div className="metric-label">Средняя посещаемость</div>
          <div className="metric-value">87%</div>
          <div className="metric-sub metric-up">
            <IconArrowUp size={11} style={{ display: 'inline' }} /> +3% vs прошлый
          </div>
        </div>
        <div className="metric">
          <div className="metric-label">Средний балл</div>
          <div className="metric-value">4.2</div>
          <div className="metric-sub metric-down">
            <IconArrowDown size={11} style={{ display: 'inline' }} /> −0.1 vs прошлый
          </div>
        </div>
        <div className="metric">
          <div className="metric-label">Скор центра</div>
          <div className="metric-value">78</div>
          <div className="metric-sub">
            <IconTrophy size={11} style={{ display: 'inline', color: '#BA7517' }} /> 4 место в рейтинге
          </div>
        </div>
      </div>

      <div className="two-col">
        <div>
          <div className="card">
            <div className="card-title">
              Активность по предметам <span>этот месяц</span>
            </div>
            {[
              ['Математика', 88, '#534AB7'],
              ['Английский', 75, '#1D9E75'],
              ['Физика', 62, '#BA7517'],
              ['Химия', 91, '#534AB7'],
              ['История', 54, '#E24B4A'],
            ].map(([label, pct, color]) => (
              <div key={label as string} className="bar-row">
                <span className="bar-label">{label}</span>
                <div className="bar-wrap">
                  <div className="bar-fill" style={{ width: `${pct}%`, background: color as string }} />
                </div>
                <span className="bar-num">{pct}%</span>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="card-title">ИИ-ассистент</div>
            <div className="ai-messages">
              <div className="ai-bubble">
                <IconRobot size={14} style={{ marginRight: 6, color: '#534AB7', verticalAlign: 'middle' }} />
                Привет! Чем могу помочь сегодня?
              </div>
              <div className="ai-msg-user">Покажи студентов с низкой посещаемостью</div>
              <div className="ai-bubble">
                <IconRobot size={14} style={{ marginRight: 6, color: '#534AB7', verticalAlign: 'middle' }} />
                Нашёл 5 студентов с посещаемостью ниже 70%. Самые критичные: Иванов А. (52%), Петров К. (58%),
                Сидорова М. (61%). Открыть полный список?
              </div>
            </div>
            <div className="ai-chat" role="button" tabIndex={0} onClick={() => navigate('/manager/ai')}>
              <IconSparkles size={16} color="#534AB7" />
              <span className="ai-input" style={{ color: 'var(--color-text-tertiary)' }}>
                Спросить ИИ...
              </span>
              <IconSend size={15} color="var(--color-text-tertiary)" />
            </div>
          </div>
        </div>

        <div>
          <div className="card">
            <div className="card-title">Требуют внимания</div>
            <table className="table">
              <thead>
                <tr>
                  <th>Студент</th>
                  <th>Проблема</th>
                  <th>Статус</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['ИА', 'Иванов А.', 'Посещ. 52%', 'badge-red', 'Критично'],
                  ['ПК', 'Петров К.', 'Посещ. 58%', 'badge-red', 'Критично'],
                  ['СМ', 'Сидорова М.', 'Балл 2.8', 'badge-amber', 'Внимание'],
                  ['НД', 'Нуров Д.', 'Посещ. 65%', 'badge-amber', 'Внимание'],
                ].map(([init, name, problem, badge, status]) => (
                  <tr key={init as string}>
                    <td>
                      <div className="flex-center">
                        <div className="avatar">{init}</div>
                        {name}
                      </div>
                    </td>
                    <td>{problem}</td>
                    <td>
                      <span className={`badge ${badge}`}>{status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card">
            <div className="card-title">
              Онбординг центра <span>{doneCount}/{steps.length} завершено</span>
            </div>
            {steps.map((step) => (
              <div key={step.id} className="checklist-item">
                <div
                  className={`check-circle${step.done ? ' done' : ''}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => toggleStep(step.id)}
                >
                  {step.done && <IconCheck size={13} />}
                </div>
                <div className={`onboard-step${step.done ? ' done-text' : ''}`}>{step.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
