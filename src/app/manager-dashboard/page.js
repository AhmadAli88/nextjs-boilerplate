'use client';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { DashboardLayout } from '@/components/layout/DashboardLayout';

export default function ManagerDashboard() {
  return (
    <ProtectedRoute requiredRole="manager">
      <DashboardLayout>
        <div className="p-6 bg-gray-50 min-h-full">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Manager Dashboard</h1>
            <p className="text-gray-600 mt-2">Welcome! Manage your team effectively.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Team Members</h3>
              <p className="text-3xl font-bold text-blue-600">12</p>
              <p className="text-sm text-gray-500 mt-1">Active members</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Projects</h3>
              <p className="text-3xl font-bold text-green-600">8</p>
              <p className="text-sm text-gray-500 mt-1">In progress</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Tasks Due</h3>
              <p className="text-3xl font-bold text-orange-600">15</p>
              <p className="text-sm text-gray-500 mt-1">This week</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Team Performance</h3>
              <p className="text-3xl font-bold text-purple-600">87%</p>
              <p className="text-sm text-gray-500 mt-1">Overall score</p>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}