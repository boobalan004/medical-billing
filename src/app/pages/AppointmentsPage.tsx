import React, { useState } from 'react';
import { Calendar as CalendarIcon, Plus, Clock, Users, Video, MapPin } from 'lucide-react';
import { toast } from 'sonner';

export function AppointmentsPage() {
  const [selectedDate, setSelectedDate] = useState('2026-02-26');

  const appointments = [
    {
      id: 1,
      time: '09:00 AM',
      patient: 'Robert Johnson',
      doctor: 'Dr. Rajesh Kumar',
      department: 'Cardiology',
      type: 'In-Person',
      status: 'Confirmed',
    },
    {
      id: 2,
      time: '10:30 AM',
      patient: 'Lisa Anderson',
      doctor: 'Dr. Priya Sharma',
      department: 'Orthopedics',
      type: 'Video Call',
      status: 'Confirmed',
    },
    {
      id: 3,
      time: '11:00 AM',
      patient: 'David Lee',
      doctor: 'Dr. Amit Patel',
      department: 'General Medicine',
      type: 'In-Person',
      status: 'Pending',
    },
    {
      id: 4,
      time: '02:00 PM',
      patient: 'Sarah Mitchell',
      doctor: 'Dr. Rajesh Kumar',
      department: 'Cardiology',
      type: 'Follow-up',
      status: 'Confirmed',
    },
    {
      id: 5,
      time: '03:30 PM',
      patient: 'James Wilson',
      doctor: 'Dr. Meera Reddy',
      department: 'Neurology',
      type: 'Video Call',
      status: 'Confirmed',
    },
  ];

  const handleAddAppointment = () => {
    toast.success('Add appointment form opened');
  };

  const handleViewAppointment = (id: number) => {
    toast.info(`Viewing appointment #${id}`);
  };

  return (
    <div className="p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900">Appointments</h2>
          <p className="text-sm text-slate-500 mt-1">Manage patient appointments and schedules</p>
        </div>
        <button
          onClick={handleAddAppointment}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold text-sm rounded-[12px] shadow-lg shadow-blue-500/30 transition-all duration-200"
        >
          <Plus className="w-5 h-5" />
          Schedule Appointment
        </button>
      </div>

      {/* Date Selector */}
      <div className="bg-white rounded-[16px] md:rounded-[20px] border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-5 mb-6">
        <div className="flex items-center gap-3">
          <CalendarIcon className="w-5 h-5 text-blue-600" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-4 py-2 border border-slate-200 rounded-[10px] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex-1 text-right">
            <span className="text-sm text-slate-600">Total: </span>
            <span className="text-sm font-bold text-slate-900">{appointments.length} appointments</span>
          </div>
        </div>
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {appointments.map((appointment) => (
          <div
            key={appointment.id}
            className="bg-white rounded-[16px] md:rounded-[20px] border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-all duration-200 overflow-hidden"
          >
            <div className="p-5 md:p-6">
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                {/* Time */}
                <div className="flex items-center gap-3 md:w-40">
                  <div className="w-12 h-12 bg-blue-100 rounded-[12px] flex items-center justify-center">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-blue-600">{appointment.time}</p>
                    <p className="text-xs text-slate-500">Duration: 30 min</p>
                  </div>
                </div>

                {/* Patient Info */}
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Patient</p>
                    <p className="text-sm font-bold text-slate-900">{appointment.patient}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Doctor</p>
                    <p className="text-sm font-bold text-slate-900">{appointment.doctor}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Department</p>
                    <p className="text-sm font-medium text-slate-700">{appointment.department}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Type</p>
                    <div className="flex items-center gap-2">
                      {appointment.type === 'Video Call' ? (
                        <Video className="w-4 h-4 text-purple-600" />
                      ) : (
                        <MapPin className="w-4 h-4 text-green-600" />
                      )}
                      <span className="text-sm font-medium text-slate-700">{appointment.type}</span>
                    </div>
                  </div>
                </div>

                {/* Status and Action */}
                <div className="flex flex-col gap-2 md:w-40">
                  <span
                    className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-medium ${
                      appointment.status === 'Confirmed'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {appointment.status}
                  </span>
                  <button
                    onClick={() => handleViewAppointment(appointment.id)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs rounded-[10px] transition-all duration-200"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
