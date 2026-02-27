import React from 'react';
import { Activity, Heart, Droplet, FileText, Download, Plus } from 'lucide-react';
import { toast } from 'sonner';

export function ClinicalPage() {
  const labReports = [
    { test: 'Complete Blood Count', date: 'Feb 24, 2026', status: 'Completed', result: 'Normal' },
    { test: 'Lipid Profile', date: 'Feb 23, 2026', status: 'Completed', result: 'Abnormal' },
    { test: 'Kidney Function Test', date: 'Feb 22, 2026', status: 'Pending', result: '-' },
    { test: 'Liver Function Test', date: 'Feb 21, 2026', status: 'Completed', result: 'Normal' },
  ];

  const vitalSigns = [
    { parameter: 'Blood Pressure', value: '120/80 mmHg', status: 'Normal', icon: Heart },
    { parameter: 'Heart Rate', value: '72 bpm', status: 'Normal', icon: Activity },
    { parameter: 'Temperature', value: '98.6°F', status: 'Normal', icon: Activity },
    { parameter: 'Oxygen Saturation', value: '98%', status: 'Normal', icon: Droplet },
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900">Clinical Records</h2>
          <p className="text-sm text-slate-500 mt-1">View and manage patient clinical data</p>
        </div>
        <button
          onClick={() => toast.success('Add new clinical record')}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold text-sm rounded-[12px] shadow-lg shadow-blue-500/30 transition-all duration-200"
        >
          <Plus className="w-5 h-5" />
          Add Record
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vital Signs */}
        <div className="bg-white rounded-[16px] md:rounded-[20px] border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.08)] overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-blue-100">
            <h3 className="text-base md:text-lg font-bold text-slate-900">Vital Signs</h3>
          </div>
          <div className="p-6 space-y-4">
            {vitalSigns.map((vital, index) => {
              const Icon = vital.icon;
              return (
                <div key={index} className="flex items-center gap-4 p-4 bg-slate-50 rounded-[12px]">
                  <div className="w-12 h-12 bg-blue-100 rounded-[12px] flex items-center justify-center">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-slate-900">{vital.parameter}</p>
                    <p className="text-lg font-bold text-blue-600 mt-1">{vital.value}</p>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                    {vital.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Lab Reports */}
        <div className="bg-white rounded-[16px] md:rounded-[20px] border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.08)] overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-200 bg-gradient-to-r from-green-50 to-green-100">
            <h3 className="text-base md:text-lg font-bold text-slate-900">Lab Reports</h3>
          </div>
          <div className="divide-y divide-slate-100">
            {labReports.map((report, index) => (
              <div key={index} className="p-5 hover:bg-blue-50/40 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-slate-900">{report.test}</p>
                    <p className="text-xs text-slate-500 mt-1">{report.date}</p>
                  </div>
                  <button
                    onClick={() => toast.info(`Downloading ${report.test}`)}
                    className="p-2 hover:bg-blue-100 rounded-[10px] transition-all"
                  >
                    <Download className="w-4 h-4 text-blue-600" />
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      report.status === 'Completed'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {report.status}
                  </span>
                  {report.result !== '-' && (
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        report.result === 'Normal'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {report.result}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
