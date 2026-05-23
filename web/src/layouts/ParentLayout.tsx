import { useQuery } from '@tanstack/react-query';
import { ShellLayout } from '@/layouts/ShellLayout';
import { parentNav, parentTitles } from '@/config/navigation';
import { fetchDashboard } from '@/api/parentApi';
import { ChildSwitcher } from '@/components/layout/ChildSwitcher';

export function ParentLayout() {
  const { data } = useQuery({ queryKey: ['dashboard'], queryFn: fetchDashboard });
  const unread = data?.global.unreadNotifications ?? 0;

  const nav = parentNav.map((section) => ({
    ...section,
    items: section.items.map((item) =>
      item.to === '/parent/notifications' ? { ...item, badge: unread || undefined } : item,
    ),
  }));

  return (
    <ShellLayout
      roleLabel="Родитель"
      subtitle={data?.parent.name.split(' ')[0] ?? 'Кабинет'}
      nav={nav}
      titles={parentTitles}
      topbarActions={<ChildSwitcher />}
    />
  );
}
