import { useQuery } from '@tanstack/react-query';
import { fetchFinance } from '@/api/parentApi';
import { formatDate, formatMoney } from '@/lib/utils';

export function FinancePage() {
  const { data, isLoading } = useQuery({ queryKey: ['finance'], queryFn: fetchFinance });

  if (isLoading || !data) return <p className="text-muted">Загрузка…</p>;

  return (
    <>
      <div className="page-intro">
        <h1>Финансы</h1>
        <p>Оплаты, задолженность и квитанции</p>
      </div>

      <div className="metrics metrics-3">
        <div className="metric">
          <div className="metric-label">Баланс</div>
          <div className="metric-value">{formatMoney(data.totalBalance)}</div>
        </div>
        <div className="metric">
          <div className="metric-label">Задолженность</div>
          <div className="metric-value" style={{ color: data.totalDebt > 0 ? '#E24B4A' : undefined }}>
            {formatMoney(data.totalDebt)}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">История оплат</div>
        <table className="table">
          <thead>
            <tr>
              <th>Центр</th>
              <th>Ребёнок</th>
              <th>Дата</th>
              <th>Сумма</th>
              <th>Статус</th>
            </tr>
          </thead>
          <tbody>
            {data.payments.map((p) => (
              <tr key={p.id}>
                <td>{p.centerName}</td>
                <td>{p.childName}</td>
                <td>{formatDate(p.date)}</td>
                <td style={{ fontWeight: 500 }}>{formatMoney(p.amount)}</td>
                <td>
                  <span className={`badge ${p.status === 'paid' ? 'badge-green' : p.status === 'overdue' ? 'badge-red' : 'badge-amber'}`}>
                    {p.status === 'paid' ? 'Оплачено' : p.status === 'overdue' ? 'Просрочено' : 'Ожидает'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
