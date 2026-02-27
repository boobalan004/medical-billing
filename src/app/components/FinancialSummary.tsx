import React from 'react';
import { BillingItem } from './BillingTable';

interface FinancialSummaryProps {
  items: BillingItem[];
  paymentMethod: string;
  onPaymentMethodChange: (method: string) => void;
}

export function FinancialSummary({ items, paymentMethod, onPaymentMethodChange }: FinancialSummaryProps) {
  const calculateSubtotal = () => {
    return items.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
  };

  const calculateTotalDiscount = () => {
    return items.reduce((sum, item) => {
      const itemSubtotal = item.unitPrice * item.quantity;
      return sum + (itemSubtotal * item.discount / 100);
    }, 0);
  };

  const calculateTotalTax = () => {
    return items.reduce((sum, item) => {
      const itemSubtotal = item.unitPrice * item.quantity;
      const afterDiscount = itemSubtotal - (itemSubtotal * item.discount / 100);
      return sum + (afterDiscount * item.tax / 100);
    }, 0);
  };

  const calculateGrandTotal = () => {
    const subtotal = calculateSubtotal();
    const discount = calculateTotalDiscount();
    const tax = calculateTotalTax();
    return subtotal - discount + tax;
  };

  const paymentMethods = [
    'Cash',
    'Credit Card',
    'Debit Card',
    'UPI',
    'Net Banking',
    'Insurance',
  ];

  return (
    <div className="bg-white rounded-[16px] md:rounded-[20px] border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.08)] overflow-hidden">
      <div className="bg-gradient-to-r from-slate-700 to-slate-900 px-4 md:px-6 py-3 md:py-4">
        <h3 className="text-white text-sm md:text-base font-semibold">Financial Summary</h3>
      </div>

      <div className="p-4 md:p-6 space-y-3 md:space-y-4">
        {/* Summary Items */}
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2">
            <span className="text-sm text-slate-600">Subtotal</span>
            <span className="text-sm font-semibold text-slate-900">₹{calculateSubtotal().toFixed(2)}</span>
          </div>

          <div className="flex justify-between items-center py-2">
            <span className="text-sm text-slate-600">Total Discount</span>
            <span className="text-sm font-semibold text-green-600">-₹{calculateTotalDiscount().toFixed(2)}</span>
          </div>

          <div className="flex justify-between items-center py-2">
            <span className="text-sm text-slate-600">Total Tax (GST)</span>
            <span className="text-sm font-semibold text-slate-900">+₹{calculateTotalTax().toFixed(2)}</span>
          </div>

          <div className="border-t-2 border-slate-200 my-3"></div>

          <div className="flex justify-between items-center py-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-[16px] px-4">
            <span className="text-base font-bold text-slate-900">Grand Total</span>
            <span className="text-2xl font-bold text-blue-700">₹{calculateGrandTotal().toFixed(2)}</span>
          </div>
        </div>

        <div className="border-t-2 border-slate-200 my-4"></div>

        {/* Payment Method Selector */}
        <div>
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-3">
            Payment Method
          </label>
          <div className="grid grid-cols-2 gap-2">
            {paymentMethods.map((method) => (
              <button
                key={method}
                onClick={() => onPaymentMethodChange(method)}
                className={`px-4 py-2.5 rounded-[12px] text-sm font-medium transition-all duration-200 ${
                  paymentMethod === method
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {method}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t-2 border-slate-200 my-4"></div>

        {/* Additional Info */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Invoice Date:</span>
            <span className="text-slate-700 font-medium">Feb 25, 2026</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Due Date:</span>
            <span className="text-slate-700 font-medium">Mar 02, 2026</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Total Items:</span>
            <span className="text-slate-700 font-medium">{items.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
}