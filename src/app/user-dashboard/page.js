'use client';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { DashboardLayout } from '@/components/layout/DashboardLayout';

export default function UserDashboard() {
  return (
    <ProtectedRoute requiredRole="user">
      <DashboardLayout>
        <div className="p-6 bg-gray-50 min-h-full">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">User Dashboard</h1>
            <p className="text-gray-600 mt-2">Hello! Here's your overview.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">My Profile</h3>
              <p className="text-sm text-gray-600 mb-4">Manage your account settings</p>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
                View Profile
              </button>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">My Tasks</h3>
              <p className="text-3xl font-bold text-orange-600 mb-2">8</p>
              <p className="text-sm text-gray-500">Pending tasks</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Notifications</h3>
              <p className="text-3xl font-bold text-red-600 mb-2">3</p>
              <p className="text-sm text-gray-500">Unread messages</p>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
