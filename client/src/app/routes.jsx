import { createBrowserRouter } from 'react-router-dom'
import AppLayout from './AppLayout'
import LandingPage from '../pages/LandingPage'
import LoginPage from '../features/auth/pages/LoginPage'
import SignupPage from '../features/auth/pages/SignupPage'
import ForgotPasswordPage from '../features/auth/pages/ForgotPasswordPage'
import CitizenDashboardPage from '../features/citizen/pages/CitizenDashboardPage'
import ProfilePage from '../pages/ProfilePage'
import BookSlotPage from '../features/citizen/pages/BookSlotPage'
import QueueStatusPage from '../features/citizen/pages/QueueStatusPage'
import ShopDashboardPage from '../features/shop/pages/ShopDashboardPage'
import AdminDashboardPage from '../features/admin/pages/AdminDashboardPage'
import SettingsPage from '../pages/SettingsPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'signup', element: <SignupPage /> },
      { path: 'forgot-password', element: <ForgotPasswordPage /> },
      { path: 'dashboard', element: <CitizenDashboardPage /> },
      { path: 'dashboard/profile', element: <ProfilePage /> },
      { path: 'dashboard/book-slot', element: <BookSlotPage /> },
      { path: 'dashboard/queue-status', element: <QueueStatusPage /> },
      { path: 'shop', element: <ShopDashboardPage /> },
      { path: 'admin', element: <AdminDashboardPage /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
])

export default router
