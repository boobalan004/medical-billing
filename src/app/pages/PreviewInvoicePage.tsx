import React from 'react';
import { useLocation, useNavigate } from 'react-router';
import { Download, Edit, ArrowLeft, Printer } from 'lucide-react';
import { toast } from 'sonner';

export function PreviewInvoicePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { billingItems = [], patientData = {}, paymentMethod = 'Cash' } = location.state || {};

  const calculateSubtotal = () => {
    return billingItems.reduce((sum: number, item: any) => sum + (item.unitPrice * item.quantity), 0);
  };

  const calculateTotalDiscount = () => {
    return billingItems.reduce((sum: number, item: any) => {
      const itemSubtotal = item.unitPrice * item.quantity;
      return sum + (itemSubtotal * item.discount / 100);
    }, 0);
  };

  const calculateTotalTax = () => {
    return billingItems.reduce((sum: number, item: any) => {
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

  const handleDownload = () => {
    toast.success('Downloading invoice PDF...');
    setTimeout(() => {
      toast.success('Invoice downloaded successfully');
    }, 1500);
  };

  const handlePrint = () => {
    window.print();
    toast.success('Print dialog opened');
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 bg-slate-100 min-h-screen">
      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <button
          onClick={() => navigate('/billing')}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium text-sm"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Billing
        </button>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handlePrint}
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-sm rounded-[12px] transition-all duration-200"
          >
            <Printer className="w-5 h-5" />
            Print
          </button>
          <button
            onClick={() => navigate('/billing')}
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold text-sm rounded-[12px] transition-all duration-200"
          >
            <Edit className="w-5 h-5" />
            Edit Invoice
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold text-sm rounded-[12px] shadow-lg shadow-blue-500/30 transition-all duration-200"
          >
            <Download className="w-5 h-5" />
            Download PDF
          </button>
        </div>
      </div>

      {/* Invoice Preview */}
      <div className="max-w-4xl mx-auto bg-white rounded-[20px] border border-slate-200 shadow-[0_12px_40px_rgba(0,0,0,0.12)] overflow-hidden">
        {/* Invoice Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-8 text-white">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">INVOICE</h1>
              <p className="text-blue-100">HealthCare ERP Hospital</p>
              <p className="text-blue-100 text-sm mt-1">123 Medical Street, Healthcare City</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-blue-100">Invoice Number</div>
              <div className="text-2xl font-bold">INV-{Date.now().toString().slice(-6)}</div>
              <div className="text-sm text-blue-100 mt-2">Date: Feb 26, 2026</div>
            </div>
          </div>
        </div>

        {/* Patient Information */}
        <div className="p-8 border-b border-slate-200">
          <h3 className="text-sm font-semibold text-slate-500 uppercase mb-4">Bill To:</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-lg font-bold text-slate-900">{patientData.name || 'N/A'}</p>
              <p className="text-sm text-slate-600 mt-1">Patient ID: {patientData.patientId || 'N/A'}</p>
              <p className="text-sm text-slate-600">{patientData.email || 'N/A'}</p>
              <p className="text-sm text-slate-600">{patientData.phone || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-slate-600">Admission Date: {patientData.admissionDate || 'N/A'}</p>
              <p className="text-sm text-slate-600">Ward/Room: {patientData.wardRoom || 'N/A'}</p>
              <p className="text-sm text-slate-600">Consulting Doctor: {patientData.consultingDoctor || 'N/A'}</p>
              <p className="text-sm text-slate-600">Payment Method: {paymentMethod}</p>
            </div>
          </div>
        </div>

        {/* Billing Items */}
        <div className="p-8">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-slate-300">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase">Service</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-slate-600 uppercase">Qty</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 uppercase">Unit Price</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 uppercase">Discount</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 uppercase">Tax</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 uppercase">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {billingItems.map((item: any) => {
                  const subtotal = item.unitPrice * item.quantity;
                  const afterDiscount = subtotal - (subtotal * item.discount / 100);
                  const total = afterDiscount + (afterDiscount * item.tax / 100);
                  
                  return (
                    <tr key={item.id}>
                      <td className="px-4 py-4 text-sm text-slate-900">{item.serviceName}</td>
                      <td className="px-4 py-4 text-sm text-center text-slate-900">{item.quantity}</td>
                      <td className="px-4 py-4 text-sm text-right text-slate-900">₹{item.unitPrice.toFixed(2)}</td>
                      <td className="px-4 py-4 text-sm text-right text-slate-900">{item.discount}%</td>
                      <td className="px-4 py-4 text-sm text-right text-slate-900">{item.tax}%</td>
                      <td className="px-4 py-4 text-sm text-right font-semibold text-slate-900">₹{total.toFixed(2)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Summary */}
          <div className="mt-8 border-t-2 border-slate-300 pt-6">
            <div className="flex justify-end">
              <div className="w-full md:w-80 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Subtotal:</span>
                  <span className="font-semibold text-slate-900">₹{calculateSubtotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Total Discount:</span>
                  <span className="font-semibold text-green-600">-₹{calculateTotalDiscount().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Total Tax (GST):</span>
                  <span className="font-semibold text-slate-900">+₹{calculateTotalTax().toFixed(2)}</span>
                </div>
                <div className="border-t-2 border-slate-300 pt-3 mt-3">
                  <div className="flex justify-between">
                    <span className="text-lg font-bold text-slate-900">Grand Total:</span>
                    <span className="text-2xl font-bold text-blue-700">₹{calculateGrandTotal().toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 p-8 border-t border-slate-200">
          <p className="text-sm text-slate-600 text-center">
            Thank you for choosing HealthCare ERP Hospital. For any queries, please contact us at admin@healthcare-erp.com
          </p>
        </div>
      </div>
    </div>
  );
}
