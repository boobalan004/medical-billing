import React from 'react';
import { X, User, Phone, Mail, Calendar, MapPin, Heart, FileText, Clock } from 'lucide-react';
import { Patient } from '../context/PatientContext';

interface ViewPatientModalProps {
  isOpen: boolean;
  onClose: () => void;
  patient: Patient | null;
}

export function ViewPatientModal({ isOpen, onClose, patient }: ViewPatientModalProps) {
  if (!isOpen || !patient) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto animate-in fade-in duration-200">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="relative bg-white rounded-[24px] shadow-[0_24px_80px_rgba(0,0,0,0.4)] w-full max-w-5xl max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-300">
          {/* Header with gradient and patient photo */}
          <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 px-8 py-12 overflow-hidden">
            {/* Decorative background shapes */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-400/20 rounded-full blur-3xl" />
            
            <div className="relative flex flex-col md:flex-row items-start md:items-center gap-6">
              {/* Patient Photo */}
              <div className="relative">
                <div className="w-32 h-32 rounded-[24px] ring-4 ring-white/30 overflow-hidden shadow-2xl">
                  <img
                    src={patient.photoUrl}
                    alt={patient.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className={`absolute -bottom-2 -right-2 px-3 py-1 rounded-full text-xs font-bold shadow-lg ${
                  patient.status === 'Active' 
                    ? 'bg-green-500 text-white' 
                    : patient.status === 'Discharged'
                    ? 'bg-slate-500 text-white'
                    : 'bg-yellow-500 text-white'
                }`}>
                  {patient.status}
                </div>
              </div>

              {/* Patient Info */}
              <div className="flex-1 text-white">
                <h2 className="text-3xl font-bold mb-2">{patient.name}</h2>
                <p className="text-blue-100 text-sm mb-4">Patient ID: {patient.id}</p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-[12px] backdrop-blur-sm">
                    <User className="w-4 h-4" />
                    <span className="text-sm font-medium">{patient.age} years • {patient.gender}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-[12px] backdrop-blur-sm">
                    <Heart className="w-4 h-4 text-red-300" />
                    <span className="text-sm font-medium">{patient.bloodGroup}</span>
                  </div>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 rounded-[12px] bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all backdrop-blur-sm"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 overflow-y-auto max-h-[calc(90vh-280px)]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Contact Information */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-[20px] p-6 border border-blue-200">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Phone className="w-5 h-5 text-blue-600" />
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Phone Number</p>
                    <p className="text-sm font-medium text-slate-900">{patient.phone}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Email Address</p>
                    <p className="text-sm font-medium text-slate-900">{patient.email}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Emergency Contact</p>
                    <p className="text-sm font-medium text-slate-900">{patient.emergencyContact}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Address</p>
                    <p className="text-sm font-medium text-slate-900">{patient.address}</p>
                  </div>
                </div>
              </div>

              {/* Medical Information */}
              <div className="bg-gradient-to-br from-green-50 to-green-100/50 rounded-[20px] p-6 border border-green-200">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-green-600" />
                  Medical Information
                </h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Admission Date</p>
                    <p className="text-sm font-medium text-slate-900">{patient.admissionDate}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Ward / Room</p>
                    <p className="text-sm font-medium text-slate-900">{patient.wardRoom || 'Not Assigned'}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Consulting Doctor</p>
                    <p className="text-sm font-medium text-slate-900">{patient.consultingDoctor || 'Not Assigned'}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Last Visit</p>
                    <p className="text-sm font-medium text-slate-900">{patient.lastVisit}</p>
                  </div>
                </div>
              </div>

              {/* Insurance Information */}
              {patient.insuranceProvider && (
                <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 rounded-[20px] p-6 border border-purple-200 md:col-span-2">
                  <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-purple-600" />
                    Insurance Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Insurance Provider</p>
                      <p className="text-sm font-medium text-slate-900">{patient.insuranceProvider}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Policy Number</p>
                      <p className="text-sm font-medium text-slate-900">{patient.policyNumber || 'N/A'}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="px-8 py-6 bg-slate-50 border-t border-slate-200 flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-white border-2 border-slate-300 hover:border-slate-400 text-slate-700 font-semibold text-sm rounded-[16px] transition-all duration-200"
            >
              Close
            </button>
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold text-sm rounded-[16px] shadow-lg shadow-blue-500/30 transition-all duration-200"
            >
              Edit Patient Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
