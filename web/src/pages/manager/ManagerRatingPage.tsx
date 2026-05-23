import { IconArrowUp, IconTrophy } from '@tabler/icons-react';

export function ManagerRatingPage() {
  return (
    <>
      <div className="section-header">
        <div className="section-title">Рейтинг центров</div>
      </div>
      <div className="card" style={{ marginBottom: 12 }}>
        <div className="flex-center" style={{ padding: '6px 0' }}>
          <div style={{ fontSize: 28, fontWeight: 500, color: '#534AB7', width: 36, textAlign: 'center' }}>4</div>
          <div className="avatar avatar-xl">SA</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 500 }}>Sunrise Academy</div>
            <div className="text-muted">Математика, Английский, Физика, Химия · Ташкент</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 20, fontWeight: 500, color: '#534AB7' }}>78</div>
            <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)' }}>скор</div>
          </div>
        </div>
        <div style={{ marginTop: 10, fontSize: 12, color: '#1D9E75', background: '#E1F5EE', padding: '8px 12px', borderRadius: 8 }}>
          <IconArrowUp size={12} style={{ verticalAlign: 'middle' }} /> Ещё 4 балла до 3 места в рейтинге
        </div>
      </div>
      <div className="card">
        <div className="card-title">Топ центров по Ташкенту</div>
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Центр</th>
              <th>Предметы</th>
              <th>Скор</th>
              <th />
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ fontWeight: 500, color: '#BA7517' }}>
                <IconTrophy size={14} /> 1
              </td>
              <td>Elite School</td>
              <td><span className="tag">Математика</span><span className="tag">Физика</span></td>
              <td style={{ fontWeight: 500 }}>94</td>
              <td><span className="badge badge-blue">Топ</span></td>
            </tr>
            <tr>
              <td style={{ fontWeight: 500 }}>2</td>
              <td>BrainUp Center</td>
              <td><span className="tag">Английский</span><span className="tag">Химия</span></td>
              <td style={{ fontWeight: 500 }}>89</td>
              <td />
            </tr>
            <tr>
              <td style={{ fontWeight: 500 }}>3</td>
              <td>IQ Academy</td>
              <td><span className="tag">Математика</span></td>
              <td style={{ fontWeight: 500 }}>82</td>
              <td />
            </tr>
            <tr style={{ background: 'var(--color-background-secondary)' }}>
              <td style={{ fontWeight: 500, color: '#534AB7' }}>4</td>
              <td style={{ fontWeight: 500, color: '#534AB7' }}>Sunrise Academy</td>
              <td><span className="tag">Математика</span><span className="tag">+3</span></td>
              <td style={{ fontWeight: 500, color: '#534AB7' }}>78</td>
              <td><span className="badge badge-brand">Вы</span></td>
            </tr>
            <tr>
              <td style={{ color: 'var(--color-text-tertiary)' }}>5</td>
              <td style={{ color: 'var(--color-text-secondary)' }}>TopMind</td>
              <td><span className="tag">Английский</span></td>
              <td style={{ color: 'var(--color-text-secondary)' }}>71</td>
              <td />
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
