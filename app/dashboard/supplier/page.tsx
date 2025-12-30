'use client';

import React, { useState } from 'react';

export default function SupplierDashboard() {
  const [tab, setTab] = useState<'milk' | 'bills'>('milk');

  const milkEntries = [
    { id: 1, date: '2025-12-20', liters: 50, fat: 4.2, amount: 1750 },
    { id: 2, date: '2025-12-21', liters: 48, fat: 4.5, amount: 1800 },
    { id: 3, date: '2025-12-22', liters: 52, fat: 4.1, amount: 1820 },
  ];

  const bills = [
    { id: 1, periodStart: '2025-12-01', periodEnd: '2025-12-31', amount: 15000, status: 'DUE' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-3xl font-bold text-gray-900">🚚 Supplier Dashboard</h1>
        <p className="text-gray-600 mt-1">View your milk records and billing information</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-2 border-b border-gray-200 bg-white rounded-lg shadow">
        {[
          { id: 'milk', label: '🥛 Milk Records' },
          { id: 'bills', label: '📋 Bills' },
        ].map((t: any) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-3 font-medium text-sm transition ${
              tab === t.id
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Milk Records Tab */}
      {tab === 'milk' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Your Milk Records</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Date</th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Liters</th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">FAT %</th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                {milkEntries.map((entry) => (
                  <tr key={entry.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-3">{new Date(entry.date).toLocaleDateString()}</td>
                    <td className="px-6 py-3 font-semibold">{entry.liters}L</td>
                    <td className="px-6 py-3">{entry.fat}%</td>
                    <td className="px-6 py-3 font-semibold text-green-600">₹{entry.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              <span className="font-semibold">Total: </span>₹{milkEntries.reduce((a, e) => a + e.amount, 0)}
            </p>
          </div>
        </div>
      )}

      {/* Bills Tab */}
      {tab === 'bills' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bills.map((bill) => (
            <div key={bill.id} className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-600">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Bill #{bill.id}</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {new Date(bill.periodStart).toLocaleDateString()} - {new Date(bill.periodEnd).toLocaleDateString()}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    bill.status === 'PAID'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}
                >
                  {bill.status}
                </span>
              </div>
              <div className="text-3xl font-bold text-gray-900 mt-4">₹{bill.amount}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
