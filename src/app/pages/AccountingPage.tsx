import React from 'react';
import { DollarSign, TrendingUp, TrendingDown, Download } from 'lucide-react';
import { toast } from 'sonner';

export function AccountingPage() {
  const financialStats = [
    { title: 'Total Revenue', value: '₹12.8M', change: '+18.4%', trend: 'up' },
    { title: 'Outstanding', value: '₹2.4M', change: '-3.1%', trend: 'down' },
    { title: 'Received Today', value: '₹847K', change: '+12.2%', trend: 'up' },
    { title: 'Expenses', value: '₹6.2M', change: '+5.8%', trend: 'up' },
  ];

  const recentTransactions = [
    { id: 'TXN-001', patient: 'Sarah Mitchell', amount: 12500, type: 'Payment Received', date: 'Feb 25, 2026' },
    { id: 'TXN-002', patient: 'John Anderson', amount: 8900, type: 'Payment Received', date: 'Feb 25, 2026' },
    { id: 'TXN-003', vendor: 'MedSupply Co.', amount: 45000, type: 'Expense', date: 'Feb 24, 2026' },
    { id: 'TXN-004', patient: 'Emma Wilson', amount: 6700, type: 'Payment Received', date: 'Feb 24, 2026' },
    { id: 'TXN-005', vendor: 'PharmaCorp', amount: 32000, type: 'Expense', date: 'Feb 23, 2026' },
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900">Accounting & Finance</h2>
          <p className="text-sm text-slate-500 mt-1">Financial overview and transactions</p>
        </div>
        <button
          onClick={() => toast.success('Generating financial report...')}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold text-sm rounded-[12px] shadow-lg shadow-blue-500/30 transition-all duration-200"
        >
          <Download className="w-5 h-5" />
          Download Report
        </button>
      </div>

      {/* Financial Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6">
        {financialStats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-[16px] md:rounded-[20px] p-5 md:p-6 border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-[12px] bg-blue-100 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex items-center gap-1">
                {stat.trend === 'up' ? (
                  <TrendingUp className="w-4 h-4 text-green-600" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-600" />
                )}
                <span
                  className={`text-sm font-semibold ${
                    stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {stat.change}
                </span>
              </div>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">{stat.value}</h3>
            <p className="text-sm text-slate-500">{stat.title}</p>
          </div>
        ))}
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-[16px] md:rounded-[20px] border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.08)] overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200">
          <h3 className="text-base md:text-lg font-bold text-slate-900">Recent Transactions</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Transaction ID</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Party</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Type</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600 uppercase">Amount</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentTransactions.map((txn) => (
                <tr key={txn.id} className="hover:bg-blue-50/40 transition-all">
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">{txn.id}</td>
                  <td className="px-6 py-4 text-sm text-slate-900">
                    {txn.patient || txn.vendor}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        txn.type === 'Payment Received'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {txn.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-right text-slate-900">
                    ₹{txn.amount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{txn.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
