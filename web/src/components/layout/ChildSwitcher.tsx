import { useQuery } from '@tanstack/react-query';
import { useChildContext } from '@/context/ChildContext';
import { fetchDashboard } from '@/api/parentApi';

export function ChildSwitcher() {
  const { selectedChildId, setSelectedChildId } = useChildContext();
  const { data } = useQuery({ queryKey: ['dashboard'], queryFn: fetchDashboard });

  if (!data?.children.length) return null;

  return (
    <select
      value={selectedChildId ?? ''}
      onChange={(e) => setSelectedChildId(e.target.value || null)}
      className="form-input"
      style={{ width: 'auto', minWidth: 160 }}
      aria-label="Выбор ребёнка"
    >
      <option value="">Все дети</option>
      {data.children.map((c) => (
        <option key={c.id} value={c.id}>
          {c.name}
        </option>
      ))}
    </select>
  );
}
