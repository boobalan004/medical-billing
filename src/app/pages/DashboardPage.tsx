import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { 
  TrendingUp, 
  Users, 
  FileText, 
  DollarSign,
  Activity,
  Calendar,
  Clock,
  ArrowUpRight,
  Sparkles
} from 'lucide-react';
import { usePatients } from '../context/PatientContext';

export function DashboardPage() {
  const navigate = useNavigate();
  const { patients } = usePatients();
  const [animateStats, setAnimateStats] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimateStats(true), 100);
  }, []);

  const stats = [
    {
      title: 'Total Patients',
      value: patients.length.toString(),
      change: '+12.5%',
      icon: Users,
      color: 'blue',
      gradient: 'from-blue-500 to-blue-700',
      action: () => navigate('/patients')
    },
    {
      title: 'Appointments Today',
      value: '48',
      change: '+8.2%',
      icon: Calendar,
      color: 'green',
      gradient: 'from-green-500 to-green-700',
      action: () => navigate('/appointments')
    },
    {
      title: 'Pending Bills',
      value: '₹2.4M',
      change: '-3.1%',
      icon: FileText,
      color: 'orange',
      gradient: 'from-orange-500 to-orange-700',
      action: () => navigate('/billing')
    },
    {
      title: 'Revenue (Month)',
      value: '₹12.8M',
      change: '+18.4%',
      icon: DollarSign,
      color: 'purple',
      gradient: 'from-purple-500 to-purple-700',
      action: () => navigate('/accounting')
    },
  ];

  const recentActivities = [
    { patient: 'Sarah Mitchell', action: 'New appointment scheduled', time: '5 mins ago', type: 'appointment', icon: Calendar },
    { patient: 'John Anderson', action: 'Invoice generated', time: '12 mins ago', type: 'billing', icon: FileText },
    { patient: 'Emma Wilson', action: 'Lab results uploaded', time: '23 mins ago', type: 'clinical', icon: Activity },
    { patient: 'Michael Brown', action: 'Payment received', time: '45 mins ago', type: 'payment', icon: DollarSign },
    { patient: 'Lisa Rodriguez', action: 'Admitted to Ward A', time: '1 hour ago', type: 'admission', icon: Users },
  ];

  const upcomingAppointments = [
    { time: '09:00 AM', patient: 'Robert Johnson', doctor: 'Dr. Kumar', department: 'Cardiology', status: 'confirmed' },
    { time: '10:30 AM', patient: 'Lisa Anderson', doctor: 'Dr. Sharma', department: 'Orthopedics', status: 'confirmed' },
    { time: '02:00 PM', patient: 'David Lee', doctor: 'Dr. Patel', department: 'General Medicine', status: 'pending' },
    { time: '03:30 PM', patient: 'Maria Garcia', doctor: 'Dr. Reddy', department: 'Neurology', status: 'confirmed' },
  ];

  const quickActions = [
    { title: 'Add Patient', icon: Users, color: 'blue', action: () => navigate('/patients') },
    { title: 'New Appointment', icon: Calendar, color: 'green', action: () => navigate('/appointments') },
    { title: 'Create Bill', icon: FileText, color: 'purple', action: () => navigate('/billing') },
    { title: 'View Reports', icon: Activity, color: 'orange', action: () => navigate('/accounting') },
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 rounded-[24px] p-6 md:p-8 mb-6 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-400/20 rounded-full blur-3xl" />
        
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-6 h-6 text-yellow-300" />
              <h1 className="text-2xl md:text-3xl font-bold text-white">Welcome back, Admin!</h1>
            </div>
            <p className="text-blue-100 text-sm md:text-base">Here's what's happening with your hospital today</p>
          </div>
          <button
            onClick={() => navigate('/billing')}
            className="px-6 py-3 bg-white hover:bg-blue-50 text-blue-700 font-semibold rounded-[16px] shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Quick Bill
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const isNegative = stat.change.startsWith('-');
          
          return (
            <button
              key={index}
              onClick={stat.action}
              className={`bg-white rounded-[20px] p-6 border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.15)] transition-all duration-300 text-left group ${
                animateStats ? 'animate-in slide-in-from-bottom-4' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-14 h-14 rounded-[16px] bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex items-center gap-1">
                  <ArrowUpRight className={`w-4 h-4 ${isNegative ? 'text-red-600 rotate-90' : 'text-green-600'}`} />
                  <span className={`text-sm font-bold ${isNegative ? 'text-red-600' : 'text-green-600'}`}>
                    {stat.change}
                  </span>
                </div>
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">{stat.value}</h3>
              <p className="text-sm text-slate-500 font-medium">{stat.title}</p>
            </button>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <button
              key={index}
              onClick={action.action}
              className="rounded-[16px] p-4 transition-all duration-200 group border"
              style={{
                backgroundImage: `linear-gradient(to bottom right, ${action.color === 'blue' ? 'rgb(240, 249, 255)' : action.color === 'green' ? 'rgb(240, 253, 244)' : action.color === 'orange' ? 'rgb(255, 251, 235)' : 'rgb(243, 232, 255)'}, ${action.color === 'blue' ? 'rgb(219, 234, 254)' : action.color === 'green' ? 'rgb(220, 252, 231)' : action.color === 'orange' ? 'rgb(254, 243, 199)' : 'rgb(231, 206, 255)'})`,
                borderColor: action.color === 'blue' ? 'rgb(191, 219, 254)' : action.color === 'green' ? 'rgb(187, 247, 208)' : action.color === 'orange' ? 'rgb(253, 186, 116)' : 'rgb(221, 214, 254)'
              }}
            >
              <Icon className="w-6 h-6 mb-2 group-hover:scale-110 transition-transform" style={{
                color: action.color === 'blue' ? 'rgb(37, 99, 235)' : action.color === 'green' ? 'rgb(34, 197, 94)' : action.color === 'orange' ? 'rgb(234, 88, 12)' : 'rgb(147, 51, 234)'
              }} />
              <p className="text-sm font-semibold" style={{
                color: action.color === 'blue' ? 'rgb(30, 58, 138)' : action.color === 'green' ? 'rgb(22, 101, 52)' : action.color === 'orange' ? 'rgb(146, 64, 14)' : 'rgb(88, 28, 135)'
              }}>{action.title}</p>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        {/* Recent Activities */}
        <div className="lg:col-span-2 bg-white rounded-[20px] border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.08)] overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-slate-100">
            <div className="flex items-center justify-between">
              <h3 className="text-base md:text-lg font-bold text-slate-900">Recent Activities</h3>
              <button
                onClick={() => navigate('/patients')}
                className="text-sm text-blue-600 hover:text-blue-700 font-semibold"
              >
                View All
              </button>
            </div>
          </div>
          <div className="divide-y divide-slate-100 max-h-[400px] overflow-y-auto">
            {recentActivities.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div key={index} className="px-6 py-4 hover:bg-blue-50/50 transition-all duration-200 cursor-pointer group">
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-[12px] bg-gradient-to-br ${
                      activity.type === 'appointment' ? 'from-green-100 to-green-200' :
                      activity.type === 'billing' ? 'from-purple-100 to-purple-200' :
                      activity.type === 'clinical' ? 'from-blue-100 to-blue-200' :
                      activity.type === 'payment' ? 'from-orange-100 to-orange-200' :
                      'from-slate-100 to-slate-200'
                    } flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-5 h-5 ${
                        activity.type === 'appointment' ? 'text-green-600' :
                        activity.type === 'billing' ? 'text-purple-600' :
                        activity.type === 'clinical' ? 'text-blue-600' :
                        activity.type === 'payment' ? 'text-orange-600' :
                        'text-slate-600'
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">{activity.patient}</p>
                      <p className="text-sm text-slate-600 mt-1">{activity.action}</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Clock className="w-3 h-3" />
                      {activity.time}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="bg-white rounded-[20px] border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.08)] overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-blue-100">
            <h3 className="text-base md:text-lg font-bold text-slate-900">Today's Schedule</h3>
          </div>
          <div className="divide-y divide-slate-100 max-h-[400px] overflow-y-auto">
            {upcomingAppointments.map((appointment, index) => (
              <div key={index} className="px-6 py-4 hover:bg-blue-50/50 transition-all duration-200 cursor-pointer group">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-[12px] flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-bold text-blue-600">{appointment.time}</span>
                    <span className={`ml-2 px-2 py-0.5 rounded-full text-xs font-semibold ${
                      appointment.status === 'confirmed' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {appointment.status}
                    </span>
                  </div>
                </div>
                <p className="text-sm font-semibold text-slate-900 mb-1">{appointment.patient}</p>
                <p className="text-xs text-slate-500">{appointment.doctor} • {appointment.department}</p>
              </div>
            ))}
          </div>
          <div className="px-6 py-4 border-t border-slate-200 bg-slate-50">
            <button 
              onClick={() => navigate('/appointments')}
              className="w-full text-center text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
            >
              View All Appointments →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Plus(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}
