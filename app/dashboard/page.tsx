'use client';

import { useSession } from 'next-auth/react';
import Link from 'next/link';

export default function DashboardHome() {
  const { data: session } = useSession();

  const dashboards = [
    {
      role: 'OWNER',
      title: '👤 Dairy Owner',
      description: 'Full control over pricing, milk entries, billing, and payments',
      href: '/dashboard/owner',
      color: 'from-blue-500 to-blue-600',
    },
    {
      role: 'SUPPLIER',
      title: '🚚 Milk Supplier',
      description: 'View milk records, bills, and payment status',
      href: '/dashboard/supplier',
      color: 'from-green-500 to-green-600',
    },
    {
      role: 'CUSTOMER',
      title: '🏠 Household Customer',
      description: 'View milk bills and payment history',
      href: '/dashboard/customer',
      color: 'from-purple-500 to-purple-600',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg shadow-lg p-8 text-white">
        <h1 className="text-4xl font-bold">🥛 Dairy Management System</h1>
        <p className="mt-2 text-blue-100">Welcome back, <span className="font-semibold">{session?.user?.email}</span></p>
        <p className="mt-1 text-sm text-blue-100">Role: <span className="font-semibold">{session?.user?.role}</span></p>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dashboards.map((dash) => (
          <div
            key={dash.role}
            className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden group"
          >
            <div className={`h-2 bg-gradient-to-r ${dash.color}`}></div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900">{dash.title}</h2>
              <p className="text-gray-600 mt-2 text-sm">{dash.description}</p>
              <Link
                href={dash.href}
                className={`inline-block mt-4 px-4 py-2 rounded-lg bg-gradient-to-r ${dash.color} text-white font-semibold hover:shadow-lg transition group-hover:translate-x-1`}
              >
                Go to Dashboard →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
          <p className="text-gray-600 text-sm font-semibold">Total Users</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">48</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
          <p className="text-gray-600 text-sm font-semibold">Milk Entries</p>
          <p className="text-3xl font-bold text-green-600 mt-2">256</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-500">
          <p className="text-gray-600 text-sm font-semibold">Pending Bills</p>
          <p className="text-3xl font-bold text-yellow-600 mt-2">12</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500">
          <p className="text-gray-600 text-sm font-semibold">Total Revenue</p>
          <p className="text-3xl font-bold text-purple-600 mt-2">₹48.5K</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-4">
          <div className="flex items-center space-x-4 pb-4 border-b border-gray-200">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-xl">🥛</div>
            <div>
              <p className="font-semibold text-gray-900">New milk entry recorded</p>
              <p className="text-sm text-gray-500">2 hours ago</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 pb-4 border-b border-gray-200">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-xl">💳</div>
            <div>
              <p className="font-semibold text-gray-900">Payment received</p>
              <p className="text-sm text-gray-500">5 hours ago</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-xl">📋</div>
            <div>
              <p className="font-semibold text-gray-900">Bill generated</p>
              <p className="text-sm text-gray-500">1 day ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
