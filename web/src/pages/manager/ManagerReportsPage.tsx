import { IconDownload, IconUpload } from '@tabler/icons-react';

export function ManagerReportsPage() {
  return (
    <>
      <div className="section-header">
        <div className="section-title">Отчёты</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="btn">
            <IconDownload size={16} />
            Excel
          </button>
          <button type="button" className="btn">
            <IconDownload size={16} />
            PDF
          </button>
        </div>
      </div>
      <div className="upload-zone" style={{ marginBottom: 16 }}>
        <IconUpload size={24} style={{ marginBottom: 8, color: 'var(--color-text-tertiary)' }} />
        <div>Загрузить данные из Excel / CSV</div>
        <div className="text-muted" style={{ marginTop: 4 }}>Студенты, оценки, посещаемость</div>
      </div>
      <div className="two-col">
        <div className="card">
          <div className="card-title">Успеваемость по группам</div>
          {[
            ['Математика A', 85, 4.4],
            ['Английский B', 73, 4.1],
            ['Физика C', 55, 3.5],
            ['Химия A', 79, 4.2],
          ].map(([label, pct, num], i) => (
            <div key={label as string} className="bar-row">
              <span className="bar-label">{label}</span>
              <div className="bar-wrap">
                <div className="bar-fill" style={{ width: `${pct}%`, background: i === 1 ? '#1D9E75' : i === 2 ? '#BA7517' : undefined }} />
              </div>
              <span className="bar-num">{num}</span>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-title">Посещаемость по неделям</div>
          {[
            ['Неделя 1', 91],
            ['Неделя 2', 88],
            ['Неделя 3', 82],
            ['Неделя 4', 87],
          ].map(([label, pct], i) => (
            <div key={label as string} className="bar-row">
              <span className="bar-label">{label}</span>
              <div className="bar-wrap">
                <div className="bar-fill" style={{ width: `${pct}%`, background: i === 2 ? '#BA7517' : undefined }} />
              </div>
              <span className="bar-num">{pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
