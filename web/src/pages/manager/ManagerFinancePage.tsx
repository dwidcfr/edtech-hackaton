import { IconDownload } from '@tabler/icons-react';

export function ManagerFinancePage() {
  return (
    <>
      <div className="section-header">
        <div className="section-title">Финансы</div>
        <button type="button" className="btn">
          <IconDownload size={16} />
          Экспорт PDF
        </button>
      </div>
      <div className="metrics metrics-3">
        <div className="metric">
          <div className="metric-label">Доходы за месяц</div>
          <div className="metric-value">12 400 000</div>
          <div className="metric-sub">сум</div>
        </div>
        <div className="metric">
          <div className="metric-label">Расходы за месяц</div>
          <div className="metric-value">4 800 000</div>
          <div className="metric-sub">сум</div>
        </div>
        <div className="metric">
          <div className="metric-label">Прибыль</div>
          <div className="metric-value metric-up">7 600 000</div>
          <div className="metric-sub">сум</div>
        </div>
      </div>
      <div className="card">
        <div className="card-title">
          Транзакции <span>май 2026</span>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Дата</th>
              <th>Описание</th>
              <th>Тип</th>
              <th>Сумма</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>01.05</td>
              <td>Оплата — группа Математика A</td>
              <td><span className="badge badge-green">Доход</span></td>
              <td style={{ fontWeight: 500, color: '#1D9E75' }}>+2 700 000</td>
            </tr>
            <tr>
              <td>03.05</td>
              <td>Зарплата — Набиев А.</td>
              <td><span className="badge badge-red">Расход</span></td>
              <td style={{ fontWeight: 500, color: '#E24B4A' }}>−900 000</td>
            </tr>
            <tr>
              <td>05.05</td>
              <td>Оплата — группа Английский B</td>
              <td><span className="badge badge-green">Доход</span></td>
              <td style={{ fontWeight: 500, color: '#1D9E75' }}>+1 960 000</td>
            </tr>
            <tr>
              <td>07.05</td>
              <td>Аренда помещения</td>
              <td><span className="badge badge-red">Расход</span></td>
              <td style={{ fontWeight: 500, color: '#E24B4A' }}>−1 500 000</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
