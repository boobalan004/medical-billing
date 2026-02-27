import React, { useState } from 'react';
import { X, Search, User, CheckCircle } from 'lucide-react';
import { usePatients, Patient } from '../context/PatientContext';

interface SelectPatientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (patient: Patient) => void;
}

export function SelectPatientModal({ isOpen, onClose, onSelect }: SelectPatientModalProps) {
  const { patients } = usePatients();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  const filteredPatients = patients.filter(patient => 
    patient.status === 'Active' && (
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.phone.includes(searchQuery)
    )
  );

  const handleSelect = () => {
    if (selectedPatient) {
      onSelect(selectedPatient);
      onClose();
      setSearchQuery('');
      setSelectedPatient(null);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto animate-in fade-in duration-200">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="relative bg-white rounded-[24px] shadow-[0_24px_80px_rgba(0,0,0,0.4)] w-full max-w-3xl max-h-[80vh] overflow-hidden animate-in zoom-in-95 duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-6 md:px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-[12px] flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl font-bold text-white">Select Patient</h2>
                  <p className="text-sm text-blue-100 mt-1">Choose a patient for billing</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-[10px] bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="p-6 border-b border-slate-200">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by name, ID, or phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-[12px] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                autoFocus
              />
            </div>
            <p className="text-xs text-slate-500 mt-2">
              {filteredPatients.length} active patient{filteredPatients.length !== 1 ? 's' : ''} available
            </p>
          </div>

          {/* Patient List */}
          <div className="overflow-y-auto max-h-[400px] p-4">
            {filteredPatients.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-slate-400" />
                </div>
                <p className="text-sm text-slate-500">No active patients found</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3">
                {filteredPatients.map((patient) => (
                  <button
                    key={patient.id}
                    onClick={() => setSelectedPatient(patient)}
                    className={`w-full p-4 rounded-[16px] border-2 transition-all duration-200 text-left ${
                      selectedPatient?.id === patient.id
                        ? 'border-blue-500 bg-blue-50 shadow-lg shadow-blue-100'
                        : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={patient.photoUrl}
                        alt={patient.name}
                        className="w-14 h-14 rounded-[12px] object-cover ring-2 ring-slate-200"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-sm font-bold text-slate-900 truncate">{patient.name}</h4>
                          {selectedPatient?.id === patient.id && (
                            <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-slate-500 mb-2">{patient.id}</p>
                        <div className="flex flex-wrap gap-2">
                          <span className="px-2 py-0.5 bg-slate-100 rounded-full text-xs font-medium text-slate-700">
                            {patient.age} yrs • {patient.gender}
                          </span>
                          <span className="px-2 py-0.5 bg-red-100 rounded-full text-xs font-medium text-red-700">
                            {patient.bloodGroup}
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-white border-2 border-slate-300 hover:border-slate-400 text-slate-700 font-semibold text-sm rounded-[16px] transition-all duration-200"
            >
              Cancel
            </button>
            <button
              onClick={handleSelect}
              disabled={!selectedPatient}
              className={`flex-1 px-6 py-3 font-semibold text-sm rounded-[16px] transition-all duration-200 ${
                selectedPatient
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg shadow-blue-500/30'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              Select Patient
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
