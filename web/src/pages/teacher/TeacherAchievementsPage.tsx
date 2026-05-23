import {
  IconAward,
  IconCertificate,
  IconCrown,
  IconDownload,
  IconRocket,
  IconStar,
  IconTrophy,
  IconUsers,
} from '@tabler/icons-react';

const titles = [
  { Icon: IconAward, color: '#BA7517', name: 'Топ преподаватель', desc: 'Лучший за май 2026', locked: false },
  { Icon: IconUsers, color: '#534AB7', name: '100% успеваемость', desc: 'Математика A — апрель', locked: false },
  { Icon: IconStar, color: '#1D9E75', name: 'Наставник года', desc: '5+ студентов улучшили балл', locked: false },
  { Icon: IconCrown, color: '#BA7517', name: 'Эксперт платформы', desc: '12 месяцев активности', locked: true },
  { Icon: IconRocket, color: '#534AB7', name: 'Легенда', desc: '100 выпускников', locked: true },
  { Icon: IconTrophy, color: '#BA7517', name: 'Топ-1 центра', desc: 'Лучший по итогам года', locked: true },
];

const certificates = [
  { color: '#534AB7', title: 'Топ преподаватель — апрель 2026', meta: 'Sunrise Academy · 01.05.2026' },
  { color: '#1D9E75', title: '100% успеваемость группы — март 2026', meta: 'Sunrise Academy · 01.04.2026' },
];

export function TeacherAchievementsPage() {
  return (
    <>
      <div className="card">
        <div className="card-title">Профессиональные звания</div>
        <div className="achiev-grid-3">
          {titles.map((t) => (
            <div key={t.name} className={`achiev-card${t.locked ? ' achiev-locked' : ''}`}>
              <t.Icon size={28} color={t.color} />
              <div className="achiev-name">{t.name}</div>
              <div className="achiev-desc">{t.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-title">Сертификаты</div>
        {certificates.map((c) => (
          <div key={c.title} className="cert-row">
            <IconCertificate size={28} color={c.color} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{c.title}</div>
              <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)' }}>{c.meta}</div>
            </div>
            <button type="button" className="btn" style={{ fontSize: 12 }}>
              <IconDownload size={14} />
              PDF
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
