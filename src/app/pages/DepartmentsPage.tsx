import React from 'react';
import { Building2, Users, Activity, Stethoscope } from 'lucide-react';
import { toast } from 'sonner';

export function DepartmentsPage() {
  const departments = [
    {
      name: 'Cardiology',
      icon: Activity,
      doctors: 8,
      patients: 45,
      beds: 20,
      available: 5,
      color: 'red',
    },
    {
      name: 'Orthopedics',
      icon: Stethoscope,
      doctors: 6,
      patients: 32,
      beds: 15,
      available: 3,
      color: 'blue',
    },
    {
      name: 'Neurology',
      icon: Activity,
      doctors: 5,
      patients: 28,
      beds: 12,
      available: 4,
      color: 'purple',
    },
    {
      name: 'General Medicine',
      icon: Stethoscope,
      doctors: 12,
      patients: 68,
      beds: 30,
      available: 8,
      color: 'green',
    },
    {
      name: 'Pediatrics',
      icon: Activity,
      doctors: 7,
      patients: 41,
      beds: 18,
      available: 6,
      color: 'pink',
    },
    {
      name: 'Emergency',
      icon: Activity,
      doctors: 10,
      patients: 15,
      beds: 25,
      available: 12,
      color: 'orange',
    },
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-slate-900">Departments</h2>
        <p className="text-sm text-slate-500 mt-1">Overview of all hospital departments</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {departments.map((dept, index) => {
          const Icon = dept.icon;
          return (
            <div
              key={index}
              onClick={() => toast.info(`Viewing ${dept.name} details`)}
              className="bg-white rounded-[16px] md:rounded-[20px] border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-all duration-200 overflow-hidden cursor-pointer"
            >
              <div className="px-6 py-5 border-b border-slate-200" style={{
                backgroundImage: `linear-gradient(to right, ${dept.color === 'blue' ? 'rgb(219, 234, 254)' : dept.color === 'green' ? 'rgb(220, 252, 231)' : dept.color === 'purple' ? 'rgb(243, 232, 255)' : 'rgb(254, 245, 230)'}, ${dept.color === 'blue' ? 'rgb(191, 219, 254)' : dept.color === 'green' ? 'rgb(187, 247, 208)' : dept.color === 'purple' ? 'rgb(221, 214, 254)' : 'rgb(253, 230, 198)'})`
              }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-[12px] flex items-center justify-center shadow-lg" style={{
                    backgroundColor: dept.color === 'blue' ? 'rgb(59, 130, 246)' : dept.color === 'green' ? 'rgb(16, 185, 129)' : dept.color === 'purple' ? 'rgb(168, 85, 247)' : 'rgb(249, 115, 22)'
                  }}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{dept.name}</h3>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Doctors</p>
                    <p className="text-2xl font-bold text-slate-900">{dept.doctors}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Patients</p>
                    <p className="text-2xl font-bold text-slate-900">{dept.patients}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-slate-500 font-semibold">Bed Availability</span>
                    <span className="text-sm font-bold text-slate-900">
                      {dept.available}/{dept.beds}
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${(dept.available / dept.beds) * 100}%`,
                        backgroundColor: dept.color === 'blue' ? 'rgb(59, 130, 246)' : dept.color === 'green' ? 'rgb(16, 185, 129)' : dept.color === 'purple' ? 'rgb(168, 85, 247)' : 'rgb(249, 115, 22)'
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
