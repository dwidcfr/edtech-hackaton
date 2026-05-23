import { IconAtom, IconFlask, IconLanguage, IconMathFunction } from '@tabler/icons-react';

const courses = [
  { name: 'Математика', teacher: 'Набиев А. · 12 тем', progress: 25, done: '3 из 12 тем завершено', bg: '#EEEDFE', color: '#534AB7', Icon: IconMathFunction },
  { name: 'Английский', teacher: 'Фазилова Г. · 8 тем', progress: 75, done: '6 из 8 тем завершено', bg: '#E1F5EE', color: '#1D9E75', Icon: IconLanguage },
  { name: 'Физика', teacher: 'Акбаров Р. · 10 тем', progress: 20, done: '2 из 10 тем завершено', bg: '#FAEEDA', color: '#BA7517', Icon: IconAtom },
  { name: 'Химия', teacher: 'Набиев А. · 9 тем', progress: 55, done: '5 из 9 тем завершено', bg: '#E6F1FB', color: '#185FA5', Icon: IconFlask },
];

export function StudentCoursesPage() {
  return (
    <div className="courses-grid">
      {courses.map((course) => (
        <div key={course.name} className="card mb-0">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div className="subject-icon" style={{ background: course.bg }}>
              <course.Icon size={18} color={course.color} />
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{course.name}</div>
              <div style={{ fontSize: 11, color: 'var(--color-text-tertiary)' }}>{course.teacher}</div>
            </div>
          </div>
          <div className="progress-bar" style={{ marginBottom: 6 }}>
            <div className="progress-fill" style={{ width: `${course.progress}%`, background: course.color }} />
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-text-tertiary)', marginBottom: 10 }}>{course.done}</div>
          <button type="button" className="btn" style={{ fontSize: 12, width: '100%', justifyContent: 'center' }}>
            Открыть курс
          </button>
        </div>
      ))}
    </div>
  );
}
