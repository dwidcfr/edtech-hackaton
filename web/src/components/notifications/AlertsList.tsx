import { formatDate } from '@/lib/utils';
import type { NotificationItem } from '@/types';

const typeBadge: Record<NotificationItem['type'], string> = {
  grade: 'badge-blue',
  absence: 'badge-red',
  achievement: 'badge-green',
  payment: 'badge-amber',
  event: 'badge-blue',
  message: 'badge-blue',
};

export function AlertsList({ items }: { items: NotificationItem[] }) {
  if (items.length === 0) {
    return <p className="text-muted">Нет уведомлений</p>;
  }

  return (
    <ul style={{ listStyle: 'none' }}>
      {items.map((item) => (
        <li
          key={item.id}
          style={{
            padding: '10px 0',
            borderBottom: '0.5px solid var(--color-border-tertiary)',
            opacity: item.read ? 1 : 1,
            background: !item.read ? 'var(--color-background-secondary)' : undefined,
            margin: !item.read ? '0 -8px' : undefined,
            paddingLeft: !item.read ? 8 : undefined,
            paddingRight: !item.read ? 8 : undefined,
            borderRadius: !item.read ? 8 : undefined,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
            <div>
              <p style={{ fontWeight: 500, fontSize: 13 }}>{item.title}</p>
              <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>{item.body}</p>
              <p className="text-muted" style={{ marginTop: 4 }}>
                {item.childName && `${item.childName} · `}
                {formatDate(item.createdAt)}
              </p>
            </div>
            <span className={`badge ${typeBadge[item.type]}`} style={{ height: 'fit-content' }}>
              {!item.read ? 'Новое' : ' '}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
