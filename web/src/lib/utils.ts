import type { Trend } from '@/types';

export function trendLabel(trend: Trend): string {
  switch (trend) {
    case 'up':
      return 'Рост';
    case 'down':
      return 'Спад';
    default:
      return 'Стабильно';
  }
}

export function trendColor(trend: Trend): string {
  switch (trend) {
    case 'up':
      return 'text-emerald-600 bg-emerald-50';
    case 'down':
      return 'text-red-600 bg-red-50';
    default:
      return 'text-slate-600 bg-slate-100';
  }
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatMoney(amount: number): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(amount);
}

export const DAY_NAMES = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
