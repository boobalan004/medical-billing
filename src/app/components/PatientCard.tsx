import React from 'react';

interface PatientInfo {
  patientId: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  bloodGroup: string;
  address: string;
  admissionDate: string;
  wardRoom: string;
  consultingDoctor: string;
  insuranceProvider: string;
  policyNumber: string;
  emergencyContact: string;
  photoUrl: string;
}

interface PatientCardProps {
  patient: PatientInfo;
}

export function PatientCard({ patient }: PatientCardProps) {
  return (
    <div className="bg-white rounded-[16px] md:rounded-[20px] border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.08)] overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-4 md:px-8 py-4 md:py-5">
        <h2 className="text-white text-base md:text-lg font-semibold">Patient Master Information</h2>
      </div>
      
      <div className="p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          {/* Patient Photo */}
          <div className="md:col-span-2 flex justify-center md:block">
            <div className="relative">
              <img
                src={patient.photoUrl}
                alt={patient.name}
                className="w-32 h-32 md:w-full md:aspect-square rounded-[16px] object-cover shadow-lg ring-4 ring-blue-100"
              />
              <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-green-500 rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold">✓</span>
              </div>
            </div>
          </div>

          {/* Patient Details Grid */}
          <div className="md:col-span-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-6 lg:gap-x-8 gap-y-4 md:gap-y-5">
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                  Patient ID
                </label>
                <p className="text-sm font-semibold text-slate-900">{patient.patientId}</p>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                  Full Name
                </label>
                <p className="text-sm font-semibold text-slate-900">{patient.name}</p>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                  Age / Gender
                </label>
                <p className="text-sm font-semibold text-slate-900">{patient.age} Years / {patient.gender}</p>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                  Blood Group
                </label>
                <p className="text-sm font-semibold text-red-600">{patient.bloodGroup}</p>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                  Phone Number
                </label>
                <p className="text-sm font-semibold text-slate-900">{patient.phone}</p>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                  Email Address
                </label>
                <p className="text-sm font-semibold text-slate-900 break-all">{patient.email}</p>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                  Admission Date
                </label>
                <p className="text-sm font-semibold text-slate-900">{patient.admissionDate}</p>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                  Ward / Room
                </label>
                <p className="text-sm font-semibold text-slate-900">{patient.wardRoom}</p>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                  Consulting Doctor
                </label>
                <p className="text-sm font-semibold text-slate-900">{patient.consultingDoctor}</p>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                  Insurance Provider
                </label>
                <p className="text-sm font-semibold text-slate-900">{patient.insuranceProvider}</p>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                  Policy Number
                </label>
                <p className="text-sm font-semibold text-slate-900">{patient.policyNumber}</p>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                  Emergency Contact
                </label>
                <p className="text-sm font-semibold text-slate-900">{patient.emergencyContact}</p>
              </div>

              <div className="sm:col-span-2 lg:col-span-4">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">
                  Address
                </label>
                <p className="text-sm font-semibold text-slate-900">{patient.address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}