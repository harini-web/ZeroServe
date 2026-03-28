// AppRoutes.jsx
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LandingPage from '../pages/public/LandingPage'
import LoginPage from '../pages/public/LoginPage'
import RegisterPage from '../pages/public/RegisterPage'
import NotFoundPage from '../pages/public/NotFoundPage'
import DonorDashboard from '../pages/donor/DonorDashboard'
import CreateListingPage from '../pages/donor/CreateListingPage'
import DonorAnalyticsPage from '../pages/donor/DonorAnalyticsPage'
import NgoDashboard from '../pages/ngo/NgoDashboard'
import RecommendedListingsPage from '../pages/ngo/RecommendedListingsPage'
import DeliveryDashboard from '../pages/delivery/DeliveryDashboard'
import DeliveryTaskDetailPage from '../pages/delivery/DeliveryTaskDetailPage'
import AdminDashboard from '../pages/admin/AdminDashboard'
import ReviewCenterPage from '../pages/admin/ReviewCenterPage'
import ProfilePage from '../pages/shared/ProfilePage'
import NotificationsPage from '../pages/shared/NotificationsPage'
import FoodDetailPage from '../pages/shared/FoodDetailPage'
import ProtectedRoute from '../components/common/ProtectedRoute'

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route path="/donor" element={<ProtectedRoute allowedRoles={['donor']}><DonorDashboard /></ProtectedRoute>} />
        <Route path="/donor/create" element={<ProtectedRoute allowedRoles={['donor']}><CreateListingPage /></ProtectedRoute>} />
        <Route path="/donor/analytics" element={<ProtectedRoute allowedRoles={['donor']}><DonorAnalyticsPage /></ProtectedRoute>} />

        <Route path="/ngo" element={<ProtectedRoute allowedRoles={['ngo']}><NgoDashboard /></ProtectedRoute>} />
        <Route path="/ngo/recommended" element={<ProtectedRoute allowedRoles={['ngo']}><RecommendedListingsPage /></ProtectedRoute>} />

        <Route path="/delivery" element={<ProtectedRoute allowedRoles={['delivery_partner']}><DeliveryDashboard /></ProtectedRoute>} />
        <Route path="/delivery/task/:id" element={<ProtectedRoute allowedRoles={['delivery_partner']}><DeliveryTaskDetailPage /></ProtectedRoute>} />

        <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/review" element={<ProtectedRoute allowedRoles={['admin']}><ReviewCenterPage /></ProtectedRoute>} />

        <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
        <Route path="/notifications" element={<ProtectedRoute><NotificationsPage /></ProtectedRoute>} />
        <Route path="/food/:id" element={<ProtectedRoute><FoodDetailPage /></ProtectedRoute>} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
