import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import LoginPage from './pages/Login/LoginPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import DoctorManagerPage from './pages/Doctors/DoctorManagerPage';
import AddDoctorPage from './pages/Doctors/AddDoctorPage';
import PatientsPage from './pages/Patients/PatientsPage';
import AppointmentsPage from './pages/Appointments/AppointmentsPage';
import NewAppointmentPage from './pages/Appointments/NewAppointmentPage';
import QueuePage from './pages/Queue/QueuePage';
import BillingPage from './pages/Billing/BillingPage';
import ReportsPage from './pages/Reports/ReportsPage';
import EndOfDayPage from './pages/EndOfDay/EndOfDayPage';
import SettingsPage from './pages/Settings/SettingsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login – full-screen, no sidebar */}
        <Route path="/login" element={<LoginPage />} />

        {/* Admin shell with sidebar + topbar */}
        <Route element={<AppShell />}>
          <Route index element={<DashboardPage />} />
          <Route path="doctors" element={<DoctorManagerPage />} />
          <Route path="doctors/add" element={<AddDoctorPage />} />
          <Route path="doctors/edit/:id" element={<AddDoctorPage />} />
          <Route path="patients" element={<PatientsPage />} />
          <Route path="appointments" element={<AppointmentsPage />} />
          <Route path="appointments/new" element={<NewAppointmentPage />} />
          <Route path="queue" element={<QueuePage />} />
          {/* <Route path="billing" element={<BillingPage />} /> */}
          <Route path="reports" element={<ReportsPage />} />
          <Route path="end-of-day" element={<EndOfDayPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
