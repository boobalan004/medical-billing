import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Plus, Eye, Download, Save, RefreshCw, User } from 'lucide-react';
import { toast } from 'sonner';
import { BillingTable, BillingItem } from '../components/BillingTable';
import { PatientCard } from '../components/PatientCard';
import { FinancialSummary } from '../components/FinancialSummary';
import { usePatients, Patient } from '../context/PatientContext';
import { SelectPatientModal } from '../components/SelectPatientModal';

export function BillingPage() {
  const navigate = useNavigate();
  const { patients } = usePatients();
  
  // Use the first active patient as default, or the first patient
  const defaultPatientData = patients.find(p => p.status === 'Active') || patients[0];
  
  const [selectedPatient, setSelectedPatient] = useState<Patient | undefined>(defaultPatientData);
  const [isSelectPatientModalOpen, setIsSelectPatientModalOpen] = useState(false);
  
  const [billingItems, setBillingItems] = useState<BillingItem[]>([
    {
      id: '1',
      serviceName: 'General Consultation',
      category: 'Consultation',
      unitPrice: 800,
      quantity: 1,
      discount: 0,
      tax: 18,
    },
    {
      id: '2',
      serviceName: 'Complete Blood Count (CBC)',
      category: 'Laboratory',
      unitPrice: 450,
      quantity: 1,
      discount: 10,
      tax: 5,
    },
    {
      id: '3',
      serviceName: 'X-Ray Chest PA View',
      category: 'Radiology',
      unitPrice: 650,
      quantity: 1,
      discount: 0,
      tax: 12,
    },
    {
      id: '4',
      serviceName: 'ECG 12-Lead',
      category: 'Cardiology',
      unitPrice: 500,
      quantity: 1,
      discount: 5,
      tax: 5,
    },
    {
      id: '5',
      serviceName: 'IV Fluid Administration',
      category: 'Treatment',
      unitPrice: 350,
      quantity: 2,
      discount: 0,
      tax: 12,
    },
  ]);

  const [paymentMethod, setPaymentMethod] = useState('Insurance');

  const patientData = selectedPatient || {
    patientId: 'PT-2026-0000',
    name: 'No Patient Selected',
    age: 0,
    gender: 'N/A',
    phone: 'N/A',
    email: 'N/A',
    bloodGroup: 'N/A',
    address: 'N/A',
    admissionDate: 'N/A',
    wardRoom: 'N/A',
    consultingDoctor: 'N/A',
    insuranceProvider: 'N/A',
    policyNumber: 'N/A',
    emergencyContact: 'N/A',
    photoUrl: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkb2N0b3IlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzE5NTM5Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
  };

  const updateBillingItem = (id: string, updates: Partial<BillingItem>) => {
    setBillingItems(items =>
      items.map(item => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const removeBillingItem = (id: string) => {
    setBillingItems(items => items.filter(item => item.id !== id));
    toast.success('Service removed from bill', {
      description: 'The service has been deleted',
    });
  };

  const addNewService = () => {
    const newId = String(Date.now());
    const newItem: BillingItem = {
      id: newId,
      serviceName: 'New Service',
      category: 'General',
      unitPrice: 100,
      quantity: 1,
      discount: 0,
      tax: 18,
    };
    setBillingItems([...billingItems, newItem]);
    toast.success('New service added', {
      description: 'Click on cells to edit the service details',
    });
  };

  const handleSaveDraft = () => {
    toast.success('Invoice saved as draft successfully', {
      description: 'You can continue editing this invoice later',
    });
  };

  const handlePreviewInvoice = () => {
    if (!selectedPatient) {
      toast.error('Please select a patient first');
      return;
    }
    navigate('/invoice/preview', { state: { billingItems, patientData, paymentMethod } });
  };

  const handleGenerateInvoice = () => {
    if (!selectedPatient) {
      toast.error('Please select a patient first');
      return;
    }
    
    toast.success('Invoice generated successfully!', {
      description: 'Downloading PDF...',
    });
    
    setTimeout(() => {
      toast.success('PDF downloaded successfully', {
        description: `Invoice for ${selectedPatient.name}`,
      });
    }, 1500);
  };

  const handleClearBill = () => {
    if (window.confirm('Are you sure you want to clear all billing items? This action cannot be undone.')) {
      setBillingItems([]);
      toast.info('All billing items cleared');
    }
  };

  const handleSelectPatient = (patient: Patient) => {
    setSelectedPatient(patient);
    toast.success(`Patient ${patient.name} selected`, {
      description: 'You can now add services and generate invoice',
    });
  };

  return (
    <div className="p-4 md:p-6 lg:p-8">
      {/* Page Header */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900">Billing & Invoicing</h2>
            <p className="text-sm text-slate-500 mt-1">Create and manage patient bills</p>
          </div>
          <button
            onClick={() => setIsSelectPatientModalOpen(true)}
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold text-sm rounded-[12px] shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-200"
          >
            <User className="w-5 h-5" />
            Change Patient
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
        {/* Main Content */}
        <div className="lg:col-span-9 space-y-4 md:space-y-6">
          {/* Patient Information Card */}
          <PatientCard patient={patientData} />

          {/* Billing Table */}
          <div className="bg-white rounded-[20px] border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.08)] overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-slate-100">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h3 className="text-base md:text-lg font-bold text-slate-900">Services & Charges</h3>
                  <p className="text-xs md:text-sm text-slate-500">Click on cells to edit values inline</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-sm rounded-[12px] transition-all duration-200" 
                    onClick={handleClearBill}
                  >
                    <RefreshCw className="w-4 h-4" />
                    Clear All
                  </button>
                  <button 
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-[12px] shadow-md hover:shadow-lg transition-all duration-200" 
                    onClick={addNewService}
                  >
                    <Plus className="w-4 h-4" />
                    Add Service
                  </button>
                </div>
              </div>
            </div>
            
            <div className="p-6">
              <BillingTable
                items={billingItems}
                onUpdateItem={updateBillingItem}
                onRemoveItem={removeBillingItem}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <button 
              onClick={handleSaveDraft}
              className="w-full sm:w-auto px-6 py-3 border-2 border-slate-300 hover:border-slate-400 hover:bg-slate-50 text-slate-700 font-semibold text-sm rounded-[16px] transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" />
              Save as Draft
            </button>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button 
                onClick={handlePreviewInvoice}
                className="px-6 py-3 border-2 border-blue-600 text-blue-600 font-semibold text-sm rounded-[16px] hover:bg-blue-50 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Eye className="w-5 h-5" />
                Preview Invoice
              </button>
              <button 
                onClick={handleGenerateInvoice}
                className="px-6 md:px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold text-sm rounded-[16px] shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                <span className="hidden sm:inline">Generate Invoice & Download PDF</span>
                <span className="sm:hidden">Generate & Download</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - Financial Summary */}
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-24">
            <FinancialSummary
              items={billingItems}
              paymentMethod={paymentMethod}
              onPaymentMethodChange={setPaymentMethod}
            />
          </div>
        </div>
      </div>

      {/* Select Patient Modal */}
      <SelectPatientModal
        isOpen={isSelectPatientModalOpen}
        onClose={() => setIsSelectPatientModalOpen(false)}
        onSelect={handleSelectPatient}
      />
    </div>
  );
}
