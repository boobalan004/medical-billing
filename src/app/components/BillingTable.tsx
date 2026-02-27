import React, { useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';

export interface BillingItem {
  id: string;
  serviceName: string;
  category: string;
  unitPrice: number;
  quantity: number;
  discount: number;
  tax: number;
}

interface BillingTableProps {
  items: BillingItem[];
  onUpdateItem: (id: string, updates: Partial<BillingItem>) => void;
  onRemoveItem: (id: string) => void;
}

export function BillingTable({ items, onUpdateItem, onRemoveItem }: BillingTableProps) {
  const [editingCell, setEditingCell] = useState<{ id: string; field: string } | null>(null);

  const handleQuantityChange = (id: string, delta: number) => {
    const item = items.find(i => i.id === id);
    if (item) {
      const newQuantity = Math.max(1, item.quantity + delta);
      onUpdateItem(id, { quantity: newQuantity });
    }
  };

  const calculateTotal = (item: BillingItem) => {
    const subtotal = item.unitPrice * item.quantity;
    const afterDiscount = subtotal - (subtotal * item.discount / 100);
    const withTax = afterDiscount + (afterDiscount * item.tax / 100);
    return withTax;
  };

  return (
    <div className="overflow-hidden rounded-[16px] md:rounded-[20px] border border-slate-200 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
      {/* Mobile Card View */}
      <div className="block md:hidden divide-y divide-slate-100">
        {items.map((item) => (
          <div key={item.id} className="p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                {editingCell?.id === item.id && editingCell?.field === 'serviceName' ? (
                  <input
                    type="text"
                    className="w-full px-2 py-1 text-sm border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={item.serviceName}
                    onChange={(e) => onUpdateItem(item.id, { serviceName: e.target.value })}
                    onBlur={() => setEditingCell(null)}
                    autoFocus
                  />
                ) : (
                  <h4
                    className="text-sm font-semibold text-slate-900 cursor-pointer hover:text-blue-600"
                    onClick={() => setEditingCell({ id: item.id, field: 'serviceName' })}
                  >
                    {item.serviceName}
                  </h4>
                )}
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mt-1">
                  {item.category}
                </span>
              </div>
              <button
                onClick={() => onRemoveItem(item.id)}
                className="p-1.5 hover:bg-red-50 rounded-lg text-slate-400 hover:text-red-600 transition-all duration-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-500 uppercase font-semibold">Unit Price</label>
                {editingCell?.id === item.id && editingCell?.field === 'unitPrice' ? (
                  <input
                    type="number"
                    className="w-full px-2 py-1 text-sm border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mt-1"
                    value={item.unitPrice}
                    onChange={(e) => onUpdateItem(item.id, { unitPrice: parseFloat(e.target.value) || 0 })}
                    onBlur={() => setEditingCell(null)}
                    autoFocus
                  />
                ) : (
                  <p
                    className="text-sm font-semibold text-slate-900 cursor-pointer hover:text-blue-600 mt-1"
                    onClick={() => setEditingCell({ id: item.id, field: 'unitPrice' })}
                  >
                    ₹{item.unitPrice.toFixed(2)}
                  </p>
                )}
              </div>

              <div>
                <label className="text-xs text-slate-500 uppercase font-semibold">Quantity</label>
                <div className="flex items-center gap-2 mt-1">
                  <button
                    onClick={() => handleQuantityChange(item.id, -1)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-blue-500 hover:text-white transition-all text-slate-700"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold text-slate-900">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(item.id, 1)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-blue-500 hover:text-white transition-all text-slate-700"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-500 uppercase font-semibold">Discount</label>
                {editingCell?.id === item.id && editingCell?.field === 'discount' ? (
                  <input
                    type="number"
                    className="w-full px-2 py-1 text-sm border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mt-1"
                    value={item.discount}
                    onChange={(e) => onUpdateItem(item.id, { discount: parseFloat(e.target.value) || 0 })}
                    onBlur={() => setEditingCell(null)}
                    autoFocus
                  />
                ) : (
                  <p
                    className="text-sm font-semibold text-slate-900 cursor-pointer hover:text-blue-600 mt-1"
                    onClick={() => setEditingCell({ id: item.id, field: 'discount' })}
                  >
                    {item.discount}%
                  </p>
                )}
              </div>

              <div>
                <label className="text-xs text-slate-500 uppercase font-semibold">Tax</label>
                {editingCell?.id === item.id && editingCell?.field === 'tax' ? (
                  <input
                    type="number"
                    className="w-full px-2 py-1 text-sm border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mt-1"
                    value={item.tax}
                    onChange={(e) => onUpdateItem(item.id, { tax: parseFloat(e.target.value) || 0 })}
                    onBlur={() => setEditingCell(null)}
                    autoFocus
                  />
                ) : (
                  <p
                    className="text-sm font-semibold text-slate-900 cursor-pointer hover:text-blue-600 mt-1"
                    onClick={() => setEditingCell({ id: item.id, field: 'tax' })}
                  >
                    {item.tax}%
                  </p>
                )}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Total</span>
                <span className="text-base font-bold text-blue-900">₹{calculateTotal(item).toFixed(2)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 bg-gradient-to-r from-slate-50 to-slate-100">
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Service Name
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Unit Price
              </th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Quantity
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Discount %
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Tax %
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Total
              </th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((item, index) => (
              <tr
                key={item.id}
                className="hover:bg-blue-50/40 transition-all duration-200"
              >
                <td className="px-6 py-4">
                  {editingCell?.id === item.id && editingCell?.field === 'serviceName' ? (
                    <input
                      type="text"
                      className="w-full px-2 py-1 text-sm border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={item.serviceName}
                      onChange={(e) => onUpdateItem(item.id, { serviceName: e.target.value })}
                      onBlur={() => setEditingCell(null)}
                      autoFocus
                    />
                  ) : (
                    <div
                      className="text-sm font-medium text-slate-900 cursor-pointer hover:text-blue-600"
                      onClick={() => setEditingCell({ id: item.id, field: 'serviceName' })}
                    >
                      {item.serviceName}
                    </div>
                  )}
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {item.category}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {editingCell?.id === item.id && editingCell?.field === 'unitPrice' ? (
                    <input
                      type="number"
                      className="w-24 px-2 py-1 text-right text-sm border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={item.unitPrice}
                      onChange={(e) => onUpdateItem(item.id, { unitPrice: parseFloat(e.target.value) || 0 })}
                      onBlur={() => setEditingCell(null)}
                      autoFocus
                    />
                  ) : (
                    <div
                      className="text-sm text-right text-slate-900 font-medium cursor-pointer hover:text-blue-600"
                      onClick={() => setEditingCell({ id: item.id, field: 'unitPrice' })}
                    >
                      ₹{item.unitPrice.toFixed(2)}
                    </div>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => handleQuantityChange(item.id, -1)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-blue-500 hover:text-white transition-all duration-200 text-slate-700"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center text-sm font-semibold text-slate-900">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => handleQuantityChange(item.id, 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-blue-500 hover:text-white transition-all duration-200 text-slate-700"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </td>
                <td className="px-6 py-4">
                  {editingCell?.id === item.id && editingCell?.field === 'discount' ? (
                    <input
                      type="number"
                      className="w-20 px-2 py-1 text-right text-sm border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={item.discount}
                      onChange={(e) => onUpdateItem(item.id, { discount: parseFloat(e.target.value) || 0 })}
                      onBlur={() => setEditingCell(null)}
                      autoFocus
                    />
                  ) : (
                    <div
                      className="text-sm text-right text-slate-900 cursor-pointer hover:text-blue-600"
                      onClick={() => setEditingCell({ id: item.id, field: 'discount' })}
                    >
                      {item.discount}%
                    </div>
                  )}
                </td>
                <td className="px-6 py-4">
                  {editingCell?.id === item.id && editingCell?.field === 'tax' ? (
                    <input
                      type="number"
                      className="w-20 px-2 py-1 text-right text-sm border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={item.tax}
                      onChange={(e) => onUpdateItem(item.id, { tax: parseFloat(e.target.value) || 0 })}
                      onBlur={() => setEditingCell(null)}
                      autoFocus
                    />
                  ) : (
                    <div
                      className="text-sm text-right text-slate-900 cursor-pointer hover:text-blue-600"
                      onClick={() => setEditingCell({ id: item.id, field: 'tax' })}
                    >
                      {item.tax}%
                    </div>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-right font-bold text-blue-900">
                    ₹{calculateTotal(item).toFixed(2)}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center">
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 transition-all duration-200"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}