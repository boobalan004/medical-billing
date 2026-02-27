import React, { useState } from 'react';
import { User, Bell, Lock, Globe, Database, Shield, Save } from 'lucide-react';
import { toast } from 'sonner';

export function SettingsPage() {
  const [settings, setSettings] = useState({
    hospitalName: 'HealthCare ERP Hospital',
    email: 'admin@healthcare-erp.com',
    phone: '+91 98765 43210',
    address: '123 Medical Street, Healthcare City',
    timezone: 'Asia/Kolkata',
    currency: 'INR',
    emailNotifications: true,
    smsNotifications: false,
    autoBackup: true,
    twoFactorAuth: false,
  });

  const handleSave = () => {
    toast.success('Settings saved successfully!');
  };

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-slate-900">Settings</h2>
        <p className="text-sm text-slate-500 mt-1">Manage system configuration and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Settings Menu */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-[16px] md:rounded-[20px] border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.08)] overflow-hidden">
            <div className="p-4 space-y-1">
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-[12px] bg-blue-50 text-blue-700 font-medium text-sm">
                <User className="w-5 h-5" />
                General
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-[12px] hover:bg-slate-50 text-slate-700 font-medium text-sm transition-all">
                <Bell className="w-5 h-5" />
                Notifications
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-[12px] hover:bg-slate-50 text-slate-700 font-medium text-sm transition-all">
                <Lock className="w-5 h-5" />
                Security
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-[12px] hover:bg-slate-50 text-slate-700 font-medium text-sm transition-all">
                <Database className="w-5 h-5" />
                Backup
              </button>
            </div>
          </div>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-[16px] md:rounded-[20px] border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.08)] overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-200">
              <h3 className="text-lg font-bold text-slate-900">General Settings</h3>
            </div>

            <div className="p-6 space-y-6">
              {/* Hospital Information */}
              <div>
                <h4 className="text-sm font-semibold text-slate-900 mb-4">Hospital Information</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">
                      Hospital Name
                    </label>
                    <input
                      type="text"
                      value={settings.hospitalName}
                      onChange={(e) => setSettings({ ...settings, hospitalName: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-[12px] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        value={settings.email}
                        onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-[12px] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={settings.phone}
                        onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-[12px] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">
                      Address
                    </label>
                    <textarea
                      value={settings.address}
                      onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-[12px] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Regional Settings */}
              <div className="pt-6 border-t border-slate-200">
                <h4 className="text-sm font-semibold text-slate-900 mb-4">Regional Settings</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">
                      Timezone
                    </label>
                    <select
                      value={settings.timezone}
                      onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-[12px] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                      <option value="America/New_York">America/New York (EST)</option>
                      <option value="Europe/London">Europe/London (GMT)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">
                      Currency
                    </label>
                    <select
                      value={settings.currency}
                      onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-[12px] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="INR">INR (₹)</option>
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Notifications */}
              <div className="pt-6 border-t border-slate-200">
                <h4 className="text-sm font-semibold text-slate-900 mb-4">Notifications</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-[12px]">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Email Notifications</p>
                      <p className="text-xs text-slate-500 mt-1">Receive notifications via email</p>
                    </div>
                    <button
                      onClick={() =>
                        setSettings({ ...settings, emailNotifications: !settings.emailNotifications })
                      }
                      className={`relative w-12 h-6 rounded-full transition-all ${
                        settings.emailNotifications ? 'bg-blue-600' : 'bg-slate-300'
                      }`}
                    >
                      <div
                        className={`absolute w-5 h-5 bg-white rounded-full top-0.5 transition-all ${
                          settings.emailNotifications ? 'left-6' : 'left-0.5'
                        }`}
                      ></div>
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-[12px]">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">SMS Notifications</p>
                      <p className="text-xs text-slate-500 mt-1">Receive notifications via SMS</p>
                    </div>
                    <button
                      onClick={() =>
                        setSettings({ ...settings, smsNotifications: !settings.smsNotifications })
                      }
                      className={`relative w-12 h-6 rounded-full transition-all ${
                        settings.smsNotifications ? 'bg-blue-600' : 'bg-slate-300'
                      }`}
                    >
                      <div
                        className={`absolute w-5 h-5 bg-white rounded-full top-0.5 transition-all ${
                          settings.smsNotifications ? 'left-6' : 'left-0.5'
                        }`}
                      ></div>
                    </button>
                  </div>
                </div>
              </div>

              {/* Save Button */}
              <div className="pt-6">
                <button
                  onClick={handleSave}
                  className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold text-sm rounded-[16px] shadow-lg shadow-blue-500/30 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <Save className="w-5 h-5" />
                  Save Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
