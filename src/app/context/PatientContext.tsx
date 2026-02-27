import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  bloodGroup: string;
  address: string;
  admissionDate: string;
  wardRoom?: string;
  consultingDoctor?: string;
  insuranceProvider?: string;
  policyNumber?: string;
  emergencyContact: string;
  lastVisit: string;
  status: 'Active' | 'Discharged' | 'Pending';
  photoUrl: string;
}

interface PatientContextType {
  patients: Patient[];
  addPatient: (patient: Omit<Patient, 'id' | 'lastVisit' | 'status'>) => void;
  updatePatient: (id: string, updates: Partial<Patient>) => void;
  deletePatient: (id: string) => void;
  getPatientById: (id: string) => Patient | undefined;
}

const PatientContext = createContext<PatientContextType | undefined>(undefined);

const defaultPatients: Patient[] = [
  {
    id: 'PT-2026-0847',
    name: 'Dr. Sarah Mitchell',
    age: 42,
    gender: 'Female',
    phone: '+91 98765 43210',
    email: 'sarah.mitchell@email.com',
    bloodGroup: 'O+',
    address: '234 Healthcare Avenue, Medical District, Mumbai, Maharashtra - 400001',
    admissionDate: 'Feb 20, 2026',
    wardRoom: 'Ward A / Room 305',
    consultingDoctor: 'Dr. Rajesh Kumar',
    insuranceProvider: 'Star Health Insurance',
    policyNumber: 'SHI/2025/784512',
    emergencyContact: '+91 98765 11111',
    lastVisit: 'Feb 20, 2026',
    status: 'Active',
    photoUrl: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkb2N0b3IlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzE5NTM5Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'PT-2026-0846',
    name: 'John Anderson',
    age: 56,
    gender: 'Male',
    phone: '+91 98765 43211',
    email: 'john.anderson@email.com',
    bloodGroup: 'A+',
    address: '456 Medical Plaza, Healthcare District, Delhi - 110001',
    admissionDate: 'Feb 22, 2026',
    wardRoom: 'Ward B / Room 201',
    consultingDoctor: 'Dr. Priya Sharma',
    insuranceProvider: 'ICICI Lombard',
    policyNumber: 'ICL/2025/991234',
    emergencyContact: '+91 98765 22222',
    lastVisit: 'Feb 24, 2026',
    status: 'Active',
    photoUrl: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkb2N0b3IlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzE5NTM5Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'PT-2026-0845',
    name: 'Emma Wilson',
    age: 34,
    gender: 'Female',
    phone: '+91 98765 43212',
    email: 'emma.wilson@email.com',
    bloodGroup: 'B+',
    address: '789 Health Street, Medical Zone, Bangalore - 560001',
    admissionDate: 'Feb 18, 2026',
    wardRoom: 'Ward C / Room 102',
    consultingDoctor: 'Dr. Amit Patel',
    insuranceProvider: 'HDFC ERGO',
    policyNumber: 'HDF/2025/445566',
    emergencyContact: '+91 98765 33333',
    lastVisit: 'Feb 23, 2026',
    status: 'Discharged',
    photoUrl: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkb2N0b3IlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzE5NTM5Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'PT-2026-0844',
    name: 'Michael Brown',
    age: 48,
    gender: 'Male',
    phone: '+91 98765 43213',
    email: 'michael.brown@email.com',
    bloodGroup: 'AB+',
    address: '321 Care Avenue, Medical Hub, Chennai - 600001',
    admissionDate: 'Feb 21, 2026',
    wardRoom: 'Ward A / Room 410',
    consultingDoctor: 'Dr. Meera Reddy',
    insuranceProvider: 'Max Bupa',
    policyNumber: 'MAX/2025/778899',
    emergencyContact: '+91 98765 44444',
    lastVisit: 'Feb 22, 2026',
    status: 'Active',
    photoUrl: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkb2N0b3IlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzE5NTM5Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export function PatientProvider({ children }: { children: ReactNode }) {
  const [patients, setPatients] = useState<Patient[]>(defaultPatients);

  const addPatient = (patientData: Omit<Patient, 'id' | 'lastVisit' | 'status'>) => {
    const newPatient: Patient = {
      ...patientData,
      id: `PT-2026-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`,
      lastVisit: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Active',
    };
    setPatients([newPatient, ...patients]);
  };

  const updatePatient = (id: string, updates: Partial<Patient>) => {
    setPatients(patients.map(patient => 
      patient.id === id ? { ...patient, ...updates } : patient
    ));
  };

  const deletePatient = (id: string) => {
    setPatients(patients.filter(patient => patient.id !== id));
  };

  const getPatientById = (id: string) => {
    return patients.find(patient => patient.id === id);
  };

  return (
    <PatientContext.Provider value={{ patients, addPatient, updatePatient, deletePatient, getPatientById }}>
      {children}
    </PatientContext.Provider>
  );
}

export function usePatients() {
  const context = useContext(PatientContext);
  if (!context) {
    throw new Error('usePatients must be used within a PatientProvider');
  }
  return context;
}
