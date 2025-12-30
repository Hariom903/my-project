'use client';

import React, { useState } from 'react';

export default function CustomerDashboard() {
  const bills = [
    { id: 101, periodStart: '2025-12-01', periodEnd: '2025-12-31', amount: 3000, status: 'PAID' },
    { id: 102, periodStart: '2026-01-01', periodEnd: '2026-01-31', amount: 3200, status: 'DUE' },
  ];

  const payments = [
    { id: 1, billId: 101, amount: 3000, method: 'UPI', date: '2025-12-25' },
  ];

  const totalDue = bills.filter((b) => b.status === 'DUE').reduce((a, b) => a + b.amount, 0);
  const totalPaid = payments.reduce((a, p) => a + p.amount, 0);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-3xl font-bold text-gray-900">🏠 Customer Dashboard</h1>
        <p className="text-gray-600 mt-1">View your milk bills and payments</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
          <p className="text-gray-600 text-sm font-semibold">Total Paid</p>
          <p className="text-3xl font-bold text-green-600 mt-2">₹{totalPaid}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-500">
          <p className="text-gray-600 text-sm font-semibold">Amount Due</p>
          <p className="text-3xl font-bold text-yellow-600 mt-2">₹{totalDue}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
          <p className="text-gray-600 text-sm font-semibold">Total Bills</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">{bills.length}</p>
        </div>
      </div>

      {/* Bills Section */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Your Bills</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">Bill ID</th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">Period</th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">Amount</th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {bills.map((bill) => (
                <tr key={bill.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-3 font-semibold">#{bill.id}</td>
                  <td className="px-6 py-3 text-sm">
                    {new Date(bill.periodStart).toLocaleDateString()} - {new Date(bill.periodEnd).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-3 font-semibold">₹{bill.amount}</td>
                  <td className="px-6 py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        bill.status === 'PAID'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {bill.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment History */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Payment History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">Bill ID</th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">Amount</th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">Method</th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">Date</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-3 font-semibold">#{payment.billId}</td>
                  <td className="px-6 py-3 font-semibold text-green-600">₹{payment.amount}</td>
                  <td className="px-6 py-3">{payment.method}</td>
                  <td className="px-6 py-3">{new Date(payment.date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
