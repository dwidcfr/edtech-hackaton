import { IconAward, IconFlame, IconStar, IconTrophy } from '@tabler/icons-react';

const students = [
  { rank: 'trophy', name: 'Назаров З.', initials: 'НЗ', avBg: '#E1F5EE', avColor: '#0F6E56', score: 97, attendance: '98%', icons: ['trophy', 'star', 'flame'], me: false },
  { rank: '2', name: 'Бекзод М.', initials: 'БМ', score: 94, attendance: '92%', icons: ['star', 'flame'], me: false },
  { rank: '3', name: 'Алия К. (вы)', initials: 'АК', score: 92, attendance: '95%', icons: ['flame', 'award'], me: true },
  { rank: '4', name: 'Хасанов С.', initials: 'ХС', score: 88, attendance: '88%', icons: ['star'], me: false, muted: true },
  { rank: '5', name: 'Рахимов Д.', initials: 'РД', score: 83, attendance: '85%', icons: [], me: false, muted: true },
  { rank: '6', name: 'Юсупов А.', initials: 'ЮА', avBg: '#FAEEDA', avColor: '#633806', score: 79, attendance: '80%', icons: [], me: false, muted: true },
];

function AchievementIcons({ icons }: { icons: string[] }) {
  return (
    <>
      {icons.includes('trophy') && <IconTrophy size={13} color="#BA7517" />}
      {icons.includes('star') && <IconStar size={13} color="#BA7517" />}
      {icons.includes('flame') && <IconFlame size={13} color="#BA7517" />}
      {icons.includes('award') && <IconAward size={13} color="#534AB7" />}
    </>
  );
}

export function StudentGroupPage() {
  return (
    <div className="card">
      <div className="card-title">
        Рейтинг группы <span>Математика A · 18 студентов</span>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Студент</th>
            <th>Скор</th>
            <th>Посещаемость</th>
            <th>Ачивки</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.name} style={s.me ? { background: '#EEEDFE' } : undefined}>
              <td style={{ color: s.rank === 'trophy' ? '#BA7517' : s.me ? '#534AB7' : 'var(--color-text-tertiary)', fontWeight: s.me ? 500 : 400 }}>
                {s.rank === 'trophy' ? <IconTrophy size={13} /> : s.rank}
              </td>
              <td>
                <div className="flex-center">
                  <div
                    className="avatar"
                    style={{
                      width: 26,
                      height: 26,
                      fontSize: 10,
                      ...(s.avBg ? { background: s.avBg, color: s.avColor } : {}),
                    }}
                  >
                    {s.initials}
                  </div>
                  <span style={{ fontWeight: s.me ? 500 : 400, color: s.me ? '#534AB7' : undefined }}>{s.name}</span>
                </div>
              </td>
              <td>
                <span className={`score-pill${s.me ? '' : ' score-pill-neutral'}`} style={s.muted ? { color: 'var(--color-text-secondary)' } : undefined}>
                  {s.score}
                </span>
              </td>
              <td>{s.attendance}</td>
              <td>
                <AchievementIcons icons={s.icons} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
