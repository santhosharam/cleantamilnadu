import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './auth'
import { Toasts } from './ui'
import Login from './Login'
import Shell from './Shell'
import Dashboard from './Dashboard'
import TableEditor from './TableEditor'
import Settings from './Settings'
import CheckIn from './CheckIn'
import './admin.css'

function Gate() {
  const { token } = useAuth()
  if (!token) return <Login />
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route index element={<Dashboard />} />
        <Route path="speakers" element={<TableEditor table="Speakers" key="Speakers" />} />
        <Route path="agenda" element={<TableEditor table="Agenda" key="Agenda" />} />
        <Route path="partners" element={<TableEditor table="Partners" key="Partners" />} />
        <Route path="announcements" element={<TableEditor table="Announcements" key="Announcements" />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
    </Routes>
  )
}

/* Everything under /admin and /checkin. Loaded only when someone opens those pages. */
export default function AdminApp({ checkin }) {
  document.title = checkin ? 'Desk check-in · Clean Tamil Nadu Confluence' : 'Admin · Clean Tamil Nadu Confluence'
  document.body.dataset.page = 'admin'
  return (
    <AuthProvider>
      <Toasts>{checkin ? <CheckIn /> : <Gate />}</Toasts>
    </AuthProvider>
  )
}
