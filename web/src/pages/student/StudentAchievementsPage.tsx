import {
  IconAward,
  IconBook2,
  IconCalendarCheck,
  IconCertificate,
  IconCrown,
  IconDownload,
  IconFlame,
  IconRocket,
  IconStar,
  IconTrophy,
} from '@tabler/icons-react';

const achievements = [
  { Icon: IconFlame, color: '#BA7517', name: 'Огненная серия', desc: '7 дней подряд', locked: false },
  { Icon: IconStar, color: '#BA7517', name: 'Отличник', desc: 'Средний балл 4.5+', locked: false },
  { Icon: IconCalendarCheck, color: '#1D9E75', name: '100% месяц', desc: 'Без пропусков', locked: false },
  { Icon: IconTrophy, color: '#534AB7', name: 'Топ-3 группы', desc: '3 место в рейтинге', locked: false },
  { Icon: IconAward, color: '#1D9E75', name: 'Первый сертификат', desc: 'Курс завершён', locked: false },
  { Icon: IconBook2, color: '#185FA5', name: 'Книжный червь', desc: '10 материалов изучено', locked: false },
  { Icon: IconCrown, color: '#BA7517', name: 'Лидер группы', desc: '#1 в рейтинге', locked: true },
  { Icon: IconRocket, color: '#534AB7', name: 'Скор 100', desc: 'Максимальный скор', locked: true },
];

export function StudentAchievementsPage() {
  return (
    <>
      <div className="card">
        <div className="card-title">
          Мои ачивки <span>12 из 24 получено</span>
        </div>
        <div className="achiev-grid">
          {achievements.map((a) => (
            <div key={a.name} className={`achiev-card${a.locked ? ' achiev-locked' : ''}`}>
              <a.Icon size={26} color={a.color} />
              <div className="achiev-name">{a.name}</div>
              <div className="achiev-desc">{a.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-title">Сертификаты</div>
        <div className="cert-row">
          <IconCertificate size={28} color="#534AB7" />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500 }}>English — Intermediate</div>
            <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)' }}>Апрель 2026 · Гульнора Фазилова</div>
          </div>
          <button type="button" className="btn" style={{ fontSize: 12 }}>
            <IconDownload size={14} />
            PDF
          </button>
        </div>
      </div>
    </>
  );
}
