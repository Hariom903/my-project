'use client';

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/lib/redux/store';
import { addEntry } from '@/lib/redux/slices/dairySlice';

export default function OwnerDashboard() {
  const [tab, setTab] = useState<'pricing' | 'milk' | 'bills' | 'payments'>('pricing');
  const [pricing, setPricing] = useState({ fatRateMultiplier: 0.5, basePricePerLiter: 30 });
  const dispatch = useDispatch<AppDispatch>();
  const { entries } = useSelector((state: RootState) => state.dairy);

  const handleAddMilk = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const newEntry = {
      id: Date.now(),
      date: formData.get('date') as string,
      liters: parseFloat(formData.get('liters') as string),
      fat: parseFloat(formData.get('fat') as string),
      amount: null,
    };
    dispatch(addEntry(newEntry));
    form.reset();
  };

  const tabs = [
    { id: 'pricing', label: '💰 Pricing', icon: '💰' },
    { id: 'milk', label: '🥛 Milk Entry', icon: '🥛' },
    { id: 'bills', label: '📋 Bills', icon: '📋' },
    { id: 'payments', label: '💳 Payments', icon: '💳' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-3xl font-bold text-gray-900">🥛 Owner Dashboard</h1>
        <p className="text-gray-600 mt-1">Manage your dairy business operations</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-2 border-b border-gray-200 bg-white rounded-lg shadow">
        {tabs.map((t: any) => (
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

      {/* Pricing Tab */}
      {tab === 'pricing' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Set Pricing Rates</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert(`Updated: FAT rate ₹${pricing.fatRateMultiplier}, Base ₹${pricing.basePricePerLiter}/L`);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  FAT Rate Multiplier (per % FAT)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={pricing.fatRateMultiplier}
                  onChange={(e) => setPricing({ ...pricing, fatRateMultiplier: parseFloat(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Base Price Per Liter (₹)
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={pricing.basePricePerLiter}
                  onChange={(e) => setPricing({ ...pricing, basePricePerLiter: parseFloat(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
              >
                Update Pricing
              </button>
            </form>
          </div>

          {/* Pricing Info Card */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg shadow p-6 border border-blue-200">
            <h3 className="font-bold text-gray-900 mb-4">Current Rates</h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-600">FAT Multiplier</p>
                <p className="text-2xl font-bold text-blue-600">₹{pricing.fatRateMultiplier}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Base Price/L</p>
                <p className="text-2xl font-bold text-blue-600">₹{pricing.basePricePerLiter}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Milk Entry Tab */}
      {tab === 'milk' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Record Entry</h2>
            <form onSubmit={handleAddMilk} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
                <input
                  type="date"
                  name="date"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Liters</label>
                <input
                  type="number"
                  name="liters"
                  step="0.5"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Fat %</label>
                <input
                  type="number"
                  name="fat"
                  step="0.1"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
              >
                Add Entry
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 bg-white rounded-lg shadow p-6 overflow-x-auto">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Entries</h2>
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">Date</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">Liters</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">FAT %</th>
                </tr>
              </thead>
              <tbody>
                {entries.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="px-4 py-8 text-center text-gray-500">
                      No entries yet
                    </td>
                  </tr>
                ) : (
                  entries.map((entry) => (
                    <tr key={entry.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-4 py-3">{new Date(entry.date).toLocaleDateString()}</td>
                      <td className="px-4 py-3">{entry.liters}L</td>
                      <td className="px-4 py-3">{entry.fat}%</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Bills Tab */}
      {tab === 'bills' && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Generate Bills</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert('Bill generation feature coming soon');
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">User ID</label>
              <input
                type="number"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Period Start</label>
              <input
                type="date"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Period End</label>
              <input
                type="date"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
              >
                Generate
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Payments Tab */}
      {tab === 'payments' && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Record Payment</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert('Payment recording feature coming soon');
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Bill ID</label>
              <input
                type="number"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Amount (₹)</label>
              <input
                type="number"
                step="0.5"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Method</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                <option>Cash</option>
                <option>UPI</option>
                <option>Card</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
              >
                Mark Payment
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
