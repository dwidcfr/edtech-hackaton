import { useQuery } from '@tanstack/react-query';
import { fetchCenters } from '@/api/parentApi';

export function CentersPage() {
  const { data, isLoading } = useQuery({ queryKey: ['centers'], queryFn: fetchCenters });

  if (isLoading || !data) return <p className="text-muted">Загрузка…</p>;

  return (
    <>
      <div className="page-intro">
        <h1>Рейтинг учебных центров</h1>
        <p>Публичный маркетплейс платформы</p>
      </div>
      <div className="two-col">
        {data.map((c, i) => (
          <div key={c.id} className="card mb-0">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <span className="text-muted">#{i + 1}</span>
                <p style={{ fontWeight: 500, fontSize: 14 }}>{c.name}</p>
                <p className="text-muted">{c.city}</p>
              </div>
              <span className="score-ring score-ring-sm">{c.score}</span>
            </div>
            <p className="text-sm" style={{ marginTop: 8 }}>{c.subjects.join(' · ')}</p>
            <p className="text-muted" style={{ marginTop: 4 }}>{c.trophies} трофеев</p>
          </div>
        ))}
      </div>
    </>
  );
}
