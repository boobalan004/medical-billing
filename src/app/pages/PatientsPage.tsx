import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Plus, Search, Filter, Eye, Edit, FileText, Trash2, Download, Users as UsersIcon } from 'lucide-react';
import { toast } from 'sonner';
import { usePatients, Patient } from '../context/PatientContext';
import { AddPatientModal } from '../components/AddPatientModal';
import { ViewPatientModal } from '../components/ViewPatientModal';

export function PatientsPage() {
  const navigate = useNavigate();
  const { patients, deletePatient } = usePatients();
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [filterStatus, setFilterStatus] = useState<'All' | 'Active' | 'Discharged' | 'Pending'>('All');

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = 
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.phone.includes(searchQuery);
    
    const matchesFilter = filterStatus === 'All' || patient.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  const stats = [
    { label: 'Total Patients', value: patients.length, color: 'blue' },
    { label: 'Active', value: patients.filter(p => p.status === 'Active').length, color: 'green' },
    { label: 'Discharged', value: patients.filter(p => p.status === 'Discharged').length, color: 'slate' },
    { label: 'Pending', value: patients.filter(p => p.status === 'Pending').length, color: 'yellow' },
  ];

  const handleViewPatient = (patient: Patient) => {
    setSelectedPatient(patient);
    setIsViewModalOpen(true);
  };

  const handleCreateBill = (patient: Patient) => {
    navigate('/billing');
    toast.success(`Creating bill for ${patient.name}`, {
      description: 'Redirecting to billing page...'
    });
  };

  const handleDeletePatient = (patient: Patient) => {
    if (window.confirm(`Are you sure you want to delete ${patient.name}? This action cannot be undone.`)) {
      deletePatient(patient.id);
      toast.success(`Patient ${patient.name} deleted successfully`, {
        description: 'The patient has been removed from the system',
      });
    }
  };

  const handleExportData = () => {
    toast.success('Exporting patient data...', {
      description: 'Your CSV file will download shortly',
    });
  };

  return (
    <div className="p-4 md:p-6 lg:p-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-[16px] md:rounded-[20px] p-4 md:p-5 border border-slate-200 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.1)] transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-slate-500 uppercase">{stat.label}</p>
              <div className="w-8 h-8 rounded-[10px] flex items-center justify-center" style={{
                backgroundColor: stat.color === 'blue' ? '#dbeafe' : stat.color === 'green' ? '#dcfce7' : stat.color === 'orange' ? '#fed7aa' : '#f3e8ff'
              }}>
                <UsersIcon className="w-4 h-4" style={{
                  color: stat.color === 'blue' ? '#2563eb' : stat.color === 'green' ? '#22c55e' : stat.color === 'orange' ? '#ea580c' : '#9333ea'
                }} />
              </div>
            </div>
            <p className="text-2xl md:text-3xl font-bold text-slate-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900">Patient Management</h2>
            <p className="text-sm text-slate-500 mt-1">
              Showing {filteredPatients.length} of {patients.length} patient{patients.length !== 1 ? 's' : ''}
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleExportData}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border-2 border-slate-300 hover:border-slate-400 text-slate-700 font-semibold text-sm rounded-[12px] transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export</span>
            </button>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold text-sm rounded-[12px] shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-200"
            >
              <Plus className="w-5 h-5" />
              Add Patient
            </button>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, ID, phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-2.5 bg-white border border-slate-200 rounded-[12px] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition-all"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium text-sm rounded-[12px] focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition-all"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Discharged">Discharged</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Patients Grid */}
      {filteredPatients.length === 0 ? (
        <div className="bg-white rounded-[20px] border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-12 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-10 h-10 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">No patients found</h3>
          <p className="text-sm text-slate-500 mb-6">Try adjusting your search or filter criteria</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setFilterStatus('All');
            }}
            className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-sm rounded-[12px] transition-all duration-200"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
          {filteredPatients.map((patient) => (
            <div
              key={patient.id}
              className="bg-white rounded-[16px] md:rounded-[20px] border border-slate-200 shadow-[0_6px_25px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.15)] transition-all duration-300 overflow-hidden group"
            >
              <div className="p-5">
                <div className="flex items-start gap-3 mb-4">
                  <div className="relative">
                    <img
                      src={patient.photoUrl}
                      alt={patient.name}
                      className="w-16 h-16 rounded-[14px] object-cover ring-2 ring-slate-200 group-hover:ring-blue-300 transition-all duration-300"
                    />
                    <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center shadow-lg ${
                      patient.status === 'Active' 
                        ? 'bg-green-500' 
                        : patient.status === 'Discharged'
                        ? 'bg-slate-500'
                        : 'bg-yellow-500'
                    }`}>
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-slate-900 truncate group-hover:text-blue-600 transition-colors">{patient.name}</h4>
                    <p className="text-xs text-slate-500 mt-1">{patient.id}</p>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold mt-2 ${
                        patient.status === 'Active'
                          ? 'bg-green-100 text-green-800'
                          : patient.status === 'Discharged'
                          ? 'bg-slate-100 text-slate-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {patient.status}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5 mb-4 pb-4 border-b border-slate-100">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Age / Gender:</span>
                    <span className="text-slate-900 font-semibold">{patient.age} / {patient.gender}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Blood Group:</span>
                    <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded-md font-bold text-xs">{patient.bloodGroup}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Phone:</span>
                    <span className="text-slate-900 font-medium truncate ml-2">{patient.phone}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Last Visit:</span>
                    <span className="text-slate-900 font-medium">{patient.lastVisit}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => handleViewPatient(patient)}
                    className="px-2 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-xs rounded-[10px] transition-all duration-200 flex items-center justify-center gap-1"
                    title="View Details"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleCreateBill(patient)}
                    className="px-2 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs rounded-[10px] transition-all duration-200 flex items-center justify-center gap-1 shadow-md hover:shadow-lg"
                    title="Create Bill"
                  >
                    <FileText className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDeletePatient(patient)}
                    className="px-2 py-2 bg-red-50 hover:bg-red-100 text-red-600 font-medium text-xs rounded-[10px] transition-all duration-200 flex items-center justify-center"
                    title="Delete Patient"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modals */}
      <AddPatientModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
      />
      <ViewPatientModal
        isOpen={isViewModalOpen}
        onClose={() => {
          setIsViewModalOpen(false);
          setSelectedPatient(null);
        }}
        patient={selectedPatient}
      />
    </div>
  );
}
