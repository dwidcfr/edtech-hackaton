import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ChildProvider } from '@/context/ChildContext';
import { ManagerLayout } from '@/layouts/ManagerLayout';
import { ParentLayout } from '@/layouts/ParentLayout';
import { LandingPage } from '@/pages/LandingPage';
import { ActivityPage } from '@/pages/ActivityPage';
import { CentersPage } from '@/pages/CentersPage';
import { ChildDetailPage } from '@/pages/ChildDetailPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { FeedbackPage } from '@/pages/FeedbackPage';
import { FinancePage } from '@/pages/FinancePage';
import { NotificationsPage } from '@/pages/NotificationsPage';
import { SchedulePage } from '@/pages/SchedulePage';
import { SettingsPage } from '@/pages/SettingsPage';
import { ManagerAiPage } from '@/pages/manager/ManagerAiPage';
import { ManagerDashboardPage } from '@/pages/manager/ManagerDashboardPage';
import { ManagerFinancePage } from '@/pages/manager/ManagerFinancePage';
import { ManagerGroupsPage } from '@/pages/manager/ManagerGroupsPage';
import { ManagerRatingPage } from '@/pages/manager/ManagerRatingPage';
import { ManagerReportsPage } from '@/pages/manager/ManagerReportsPage';
import { ManagerSchedulePage } from '@/pages/manager/ManagerSchedulePage';
import { ManagerSettingsPage } from '@/pages/manager/ManagerSettingsPage';
import { ManagerStudentsPage } from '@/pages/manager/ManagerStudentsPage';
import { ManagerTeachersPage } from '@/pages/manager/ManagerTeachersPage';
import { StudentAchievementsPage } from '@/pages/student/StudentAchievementsPage';
import { StudentAiPage } from '@/pages/student/StudentAiPage';
import { StudentChatPage } from '@/pages/student/StudentChatPage';
import { StudentCoursesPage } from '@/pages/student/StudentCoursesPage';
import { StudentGradesPage } from '@/pages/student/StudentGradesPage';
import { StudentGroupPage } from '@/pages/student/StudentGroupPage';
import { StudentHomePage } from '@/pages/student/StudentHomePage';
import { StudentNotificationsPage } from '@/pages/student/StudentNotificationsPage';
import { StudentSchedulePage } from '@/pages/student/StudentSchedulePage';
import { StudentLayout } from '@/layouts/StudentLayout';
import { TeacherLayout } from '@/layouts/TeacherLayout';
import { TeacherAchievementsPage } from '@/pages/teacher/TeacherAchievementsPage';
import { TeacherAiPage } from '@/pages/teacher/TeacherAiPage';
import { TeacherAttendancePage } from '@/pages/teacher/TeacherAttendancePage';
import { TeacherChatPage } from '@/pages/teacher/TeacherChatPage';
import { TeacherHomePage } from '@/pages/teacher/TeacherHomePage';
import { TeacherJournalPage } from '@/pages/teacher/TeacherJournalPage';
import { TeacherMaterialsPage } from '@/pages/teacher/TeacherMaterialsPage';
import { TeacherStudentsPage } from '@/pages/teacher/TeacherStudentsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/manager" element={<ManagerLayout />}>
          <Route index element={<ManagerDashboardPage />} />
          <Route path="students" element={<ManagerStudentsPage />} />
          <Route path="teachers" element={<ManagerTeachersPage />} />
          <Route path="groups" element={<ManagerGroupsPage />} />
          <Route path="schedule" element={<ManagerSchedulePage />} />
          <Route path="finance" element={<ManagerFinancePage />} />
          <Route path="reports" element={<ManagerReportsPage />} />
          <Route path="rating" element={<ManagerRatingPage />} />
          <Route path="ai" element={<ManagerAiPage />} />
          <Route path="settings" element={<ManagerSettingsPage />} />
        </Route>
        <Route path="/student" element={<StudentLayout />}>
          <Route index element={<StudentHomePage />} />
          <Route path="grades" element={<StudentGradesPage />} />
          <Route path="schedule" element={<StudentSchedulePage />} />
          <Route path="courses" element={<StudentCoursesPage />} />
          <Route path="chat" element={<StudentChatPage />} />
          <Route path="achievements" element={<StudentAchievementsPage />} />
          <Route path="group" element={<StudentGroupPage />} />
          <Route path="ai" element={<StudentAiPage />} />
          <Route path="notifications" element={<StudentNotificationsPage />} />
        </Route>
        <Route path="/teacher" element={<TeacherLayout />}>
          <Route index element={<TeacherHomePage />} />
          <Route path="journal" element={<TeacherJournalPage />} />
          <Route path="attendance" element={<TeacherAttendancePage />} />
          <Route path="students" element={<TeacherStudentsPage />} />
          <Route path="materials" element={<TeacherMaterialsPage />} />
          <Route path="chat" element={<TeacherChatPage />} />
          <Route path="achievements" element={<TeacherAchievementsPage />} />
          <Route path="ai" element={<TeacherAiPage />} />
        </Route>
        <Route
          path="/parent"
          element={
            <ChildProvider>
              <ParentLayout />
            </ChildProvider>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="children/:childId" element={<ChildDetailPage />} />
          <Route path="schedule" element={<SchedulePage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="finance" element={<FinancePage />} />
          <Route path="activity" element={<ActivityPage />} />
          <Route path="centers" element={<CentersPage />} />
          <Route path="feedback" element={<FeedbackPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
