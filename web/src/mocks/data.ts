import type {
  CenterRating,
  ChildDetail,
  ContactPerson,
  FinanceSummary,
  ParentAchievement,
  ParentDashboard,
  PrivacySettings,
  SurveyItem,
} from '@/types';

const now = new Date();
const daysAgo = (n: number) => {
  const d = new Date(now);
  d.setDate(d.getDate() - n);
  return d.toISOString().split('T')[0];
};

export const mockDashboard: ParentDashboard = {
  parent: {
    id: 'p1',
    name: 'Елена Петрова',
    email: 'elena@example.com',
    achievementsCount: 3,
    language: 'ru',
  },
  global: {
    childrenCount: 2,
    centersCount: 3,
    avgScore: 74,
    avgAttendance: 91,
    avgActivity: 68,
    unreadNotifications: 4,
  },
  children: [
    {
      id: 'c1',
      name: 'Анна Петрова',
      age: 12,
      trend: 'up',
      aggregated: {
        score: 82,
        attendance: 94,
        gradesAvg: 4.6,
        activity: 75,
        lastUpdated: daysAgo(0),
      },
      enrollments: [
        {
          centerId: 'ctr1',
          centerName: 'ЛингваСтарт',
          city: 'Москва',
          groupName: 'Английский B2',
          subjects: ['Английский'],
          metrics: { score: 85, attendance: 96, gradesAvg: 4.7, activity: 80, lastUpdated: daysAgo(0) },
          trend: 'up',
          groupRank: 3,
          groupSize: 14,
        },
        {
          centerId: 'ctr2',
          centerName: 'Математика Плюс',
          city: 'Москва',
          groupName: 'Алгебра 7 класс',
          subjects: ['Математика'],
          metrics: { score: 78, attendance: 92, gradesAvg: 4.4, activity: 70, lastUpdated: daysAgo(1) },
          trend: 'stable',
          groupRank: 5,
          groupSize: 12,
        },
      ],
    },
    {
      id: 'c2',
      name: 'Иван Петров',
      age: 9,
      trend: 'down',
      aggregated: {
        score: 66,
        attendance: 88,
        gradesAvg: 3.9,
        activity: 61,
        lastUpdated: daysAgo(0),
      },
      enrollments: [
        {
          centerId: 'ctr3',
          centerName: 'РобоКласс',
          city: 'Москва',
          groupName: 'Scratch Junior',
          subjects: ['Программирование', 'Робототехника'],
          metrics: { score: 66, attendance: 88, gradesAvg: 3.9, activity: 61, lastUpdated: daysAgo(0) },
          trend: 'down',
          groupRank: 8,
          groupSize: 10,
        },
      ],
    },
  ],
  recentAlerts: [
    {
      id: 'n1',
      type: 'absence',
      title: 'Пропуск занятия',
      body: 'Иван не пришёл на занятие «Scratch» 22 мая',
      childId: 'c2',
      childName: 'Иван Петров',
      createdAt: daysAgo(1),
      read: false,
    },
    {
      id: 'n2',
      type: 'grade',
      title: 'Новая оценка',
      body: 'Анна: контрольная по английскому — 5',
      childId: 'c1',
      childName: 'Анна Петрова',
      createdAt: daysAgo(2),
      read: false,
    },
    {
      id: 'n3',
      type: 'achievement',
      title: 'Новая ачивка',
      body: 'Анна получила «100% посещаемость»',
      childId: 'c1',
      childName: 'Анна Петрова',
      createdAt: daysAgo(3),
      read: true,
    },
    {
      id: 'n4',
      type: 'payment',
      title: 'Напоминание об оплате',
      body: 'Задолженность по РобоКласс — 4 500 ₽',
      childId: 'c2',
      childName: 'Иван Петров',
      createdAt: daysAgo(5),
      read: false,
    },
  ],
};

function buildChildDetail(childId: string): ChildDetail | null {
  const child = mockDashboard.children.find((c) => c.id === childId);
  if (!child) return null;

  const gradeHistory = Array.from({ length: 8 }, (_, i) => {
    const base = child.aggregated.gradesAvg * 20;
    return {
      date: daysAgo(56 - i * 7),
      score: Math.round(base + (Math.random() * 10 - 5)),
      groupAvg: Math.round(base - 3 + (Math.random() * 6 - 3)),
    };
  });

  return {
    child,
    gradeHistory,
    courses: child.enrollments.flatMap((e, idx) =>
      e.subjects.map((subj, sIdx) => ({
        id: `${child.id}-${idx}-${sIdx}`,
        name: subj,
        centerName: e.centerName,
        progressPercent: 55 + idx * 15 + sIdx * 10,
        missedTopics: sIdx === 0 && idx === 0 ? ['Past Perfect', 'Conditionals'] : [],
      })),
    ),
    behindSubjects:
      child.trend === 'down' ? ['Программирование: циклы и условия'] : [],
    activityFeed: [
      {
        id: 'a1',
        type: 'achievement',
        title: 'Получена ачивка',
        description: '«Активный участник»',
        date: daysAgo(2),
        centerName: child.enrollments[0].centerName,
      },
      {
        id: 'a2',
        type: 'assignment',
        title: 'Сдано задание',
        description: 'Домашняя работа по математике',
        date: daysAgo(4),
        centerName: child.enrollments[child.enrollments.length - 1].centerName,
      },
      {
        id: 'a3',
        type: 'grade',
        title: 'Новая оценка: 5',
        description: 'Контрольная работа',
        date: daysAgo(6),
        centerName: child.enrollments[0].centerName,
      },
    ],
    achievements: [
      { id: 'ach1', title: '100% посещаемость', icon: '🎯', date: daysAgo(10), centerName: child.enrollments[0].centerName },
      { id: 'ach2', title: 'Лучший в группе', icon: '🏆', date: daysAgo(30), centerName: child.enrollments[0].centerName },
    ],
    schedule: [
      { id: 's1', dayOfWeek: 1, startTime: '16:00', endTime: '17:30', subject: 'Английский', teacher: 'Мария Сидорова', centerName: 'ЛингваСтарт', room: '204' },
      { id: 's2', dayOfWeek: 3, startTime: '17:00', endTime: '18:30', subject: 'Математика', teacher: 'Алексей Козлов', centerName: 'Математика Плюс' },
      { id: 's3', dayOfWeek: 5, startTime: '15:00', endTime: '16:30', subject: 'Scratch', teacher: 'Ольга Новикова', centerName: 'РобоКласс' },
    ],
    attendanceLog: [
      { id: 'att1', date: daysAgo(1), subject: 'Scratch', centerName: 'РобоКласс', status: childId === 'c2' ? 'absent' : 'present' },
      { id: 'att2', date: daysAgo(3), subject: 'Английский', centerName: 'ЛингваСтарт', status: 'present' },
      { id: 'att3', date: daysAgo(5), subject: 'Математика', centerName: 'Математика Плюс', status: 'late' },
      { id: 'att4', date: daysAgo(7), subject: 'Английский', centerName: 'ЛингваСтарт', status: 'present' },
    ],
    upcoming: [
      { id: 'u1', title: 'Контрольная по алгебре', type: 'exam', date: daysAgo(-5), centerName: 'Математика Плюс', subject: 'Математика' },
      { id: 'u2', title: 'Сдать проект Scratch', type: 'deadline', date: daysAgo(-3), centerName: 'РобоКласс', subject: 'Программирование' },
      { id: 'u3', title: 'Родительское собрание', type: 'event', date: daysAgo(-10), centerName: 'ЛингваСтарт' },
    ],
    teachers: [
      ...child.enrollments.map((e, i): ContactPerson => ({
        id: `t${i}`,
        name: i === 0 ? 'Мария Сидорова' : i === 1 ? 'Алексей Козлов' : 'Ольга Новикова',
        role: 'teacher',
        subject: e.subjects[0],
        centerName: e.centerName,
        email: `teacher${i}@center.ru`,
      })),
      {
        id: 'm1',
        name: 'Дмитрий Волков',
        role: 'manager',
        centerName: child.enrollments[0].centerName,
        email: 'manager@center.ru',
      },
    ],
  };
}

export function getMockChildDetail(childId: string): ChildDetail | null {
  return buildChildDetail(childId);
}

export const mockFinance: FinanceSummary = {
  totalBalance: 0,
  totalDebt: 4500,
  payments: [
    { id: 'pay1', date: daysAgo(30), amount: 12000, centerName: 'ЛингваСтарт', childName: 'Анна Петрова', status: 'paid', receiptUrl: '#' },
    { id: 'pay2', date: daysAgo(60), amount: 8500, centerName: 'Математика Плюс', childName: 'Анна Петрова', status: 'paid', receiptUrl: '#' },
    { id: 'pay3', date: daysAgo(15), amount: 9000, centerName: 'РобоКласс', childName: 'Иван Петров', status: 'overdue' },
  ],
};

export const mockParentAchievements: ParentAchievement[] = [
  { id: 'pa1', title: 'Активный родитель', description: 'Заходили 7 дней подряд', icon: '👀', earnedAt: daysAgo(20) },
  { id: 'pa2', title: 'В курсе дел', description: 'Прочитали все уведомления за месяц', icon: '📬', earnedAt: daysAgo(45) },
  { id: 'pa3', title: 'Наставник', description: 'Оставили отзыв преподавателю', icon: '✍️' },
];

export const mockCenters: CenterRating[] = [
  { id: 'ctr1', name: 'ЛингваСтарт', city: 'Москва', score: 88, subjects: ['Английский', 'Немецкий'], trophies: 12 },
  { id: 'ctr2', name: 'Математика Плюс', city: 'Москва', score: 82, subjects: ['Математика'], trophies: 8 },
  { id: 'ctr3', name: 'РобоКласс', city: 'Москва', score: 79, subjects: ['Программирование'], trophies: 5 },
  { id: 'ctr4', name: 'АртСтудия', city: 'Санкт-Петербург', score: 85, subjects: ['Рисование', 'Дизайн'], trophies: 7 },
];

export const mockSurveys: SurveyItem[] = [
  { id: 'sv1', title: 'Оценка качества занятий', centerName: 'ЛингваСтарт', deadline: daysAgo(-7), completed: false },
  { id: 'sv2', title: 'Удобство расписания', centerName: 'РобоКласс', deadline: daysAgo(-14), completed: true },
];

export const defaultPrivacy: PrivacySettings = {
  showChildInLeaderboard: true,
  allowTeacherContact: true,
  emailNotifications: true,
  pushNotifications: true,
};
