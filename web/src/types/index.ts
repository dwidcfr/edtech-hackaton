export type Trend = 'up' | 'down' | 'stable';

export interface StudentMetrics {
  score: number;
  attendance: number;
  gradesAvg: number;
  activity: number;
  lastUpdated: string;
}

export interface Enrollment {
  centerId: string;
  centerName: string;
  city: string;
  groupName: string;
  subjects: string[];
  metrics: StudentMetrics;
  trend: Trend;
  groupRank: number;
  groupSize: number;
}

export interface ChildSummary {
  id: string;
  name: string;
  age: number;
  avatarUrl?: string;
  enrollments: Enrollment[];
  aggregated: StudentMetrics;
  trend: Trend;
}

export interface NotificationItem {
  id: string;
  type: 'grade' | 'absence' | 'achievement' | 'payment' | 'event' | 'message';
  title: string;
  body: string;
  childId?: string;
  childName?: string;
  createdAt: string;
  read: boolean;
}

export interface GlobalStats {
  childrenCount: number;
  centersCount: number;
  avgScore: number;
  avgAttendance: number;
  avgActivity: number;
  unreadNotifications: number;
}

export interface ParentProfile {
  id: string;
  name: string;
  email: string;
  achievementsCount: number;
  language: 'ru' | 'en';
}

export interface ParentDashboard {
  parent: ParentProfile;
  global: GlobalStats;
  children: ChildSummary[];
  recentAlerts: NotificationItem[];
}

export interface GradePoint {
  date: string;
  score: number;
  groupAvg: number;
}

export interface CourseProgress {
  id: string;
  name: string;
  centerName: string;
  progressPercent: number;
  missedTopics: string[];
}

export interface ChildDetail {
  child: ChildSummary;
  gradeHistory: GradePoint[];
  courses: CourseProgress[];
  behindSubjects: string[];
  activityFeed: ActivityItem[];
  achievements: Achievement[];
  schedule: ScheduleItem[];
  attendanceLog: AttendanceRecord[];
  upcoming: UpcomingEvent[];
  teachers: ContactPerson[];
}

export interface ActivityItem {
  id: string;
  type: 'achievement' | 'assignment' | 'grade' | 'competition';
  title: string;
  description: string;
  date: string;
  centerName: string;
}

export interface Achievement {
  id: string;
  title: string;
  icon: string;
  date: string;
  centerName: string;
}

export interface ScheduleItem {
  id: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  subject: string;
  teacher: string;
  centerName: string;
  room?: string;
}

export interface AttendanceRecord {
  id: string;
  date: string;
  subject: string;
  centerName: string;
  status: 'present' | 'absent' | 'late' | 'excused';
}

export interface UpcomingEvent {
  id: string;
  title: string;
  type: 'exam' | 'deadline' | 'event';
  date: string;
  centerName: string;
  subject?: string;
}

export interface ContactPerson {
  id: string;
  name: string;
  role: 'teacher' | 'manager';
  subject?: string;
  centerName: string;
  email: string;
}

export interface PaymentRecord {
  id: string;
  date: string;
  amount: number;
  centerName: string;
  childName: string;
  status: 'paid' | 'pending' | 'overdue';
  receiptUrl?: string;
}

export interface FinanceSummary {
  totalBalance: number;
  totalDebt: number;
  payments: PaymentRecord[];
}

export interface ParentAchievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  earnedAt?: string;
}

export interface SurveyItem {
  id: string;
  title: string;
  centerName: string;
  deadline: string;
  completed: boolean;
}

export interface CenterRating {
  id: string;
  name: string;
  city: string;
  score: number;
  subjects: string[];
  trophies: number;
}

export interface PrivacySettings {
  showChildInLeaderboard: boolean;
  allowTeacherContact: boolean;
  emailNotifications: boolean;
  pushNotifications: boolean;
}
