import React, { useState, useEffect } from 'react';
import { useGetProfileQuery, useUpdateProfileMutation } from '../store/api/usersApi';

export const SettingsView: React.FC = () => {
  const { data: user, isLoading } = useGetProfileQuery();
  const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation();

  const [preferences, setPreferences] = useState({
    push: true,
    email: true,
    sms: false,
    orderUpdates: true,
    promotions: true,
  });

  useEffect(() => {
    if (user && user.notificationPreferences) {
      const prefs: any = user.notificationPreferences;
      setPreferences({
        push: prefs.push ?? true,
        email: prefs.email ?? true,
        sms: prefs.sms ?? false,
        orderUpdates: prefs.orderUpdates ?? true,
        promotions: prefs.promotions ?? true,
      });
    }
  }, [user]);

  const toggleSwitch = (key: keyof typeof preferences) => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = async () => {
    try {
      await updateProfile({ notificationPreferences: preferences }).unwrap();
      alert('Preferences updated successfully');
    } catch (error) {
      alert('Failed to update preferences');
    }
  };

  if (isLoading) {
    return <div className="p-8">Loading settings...</div>;
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-gray-900">Settings & Preferences</h1>
      
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-8">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h2 className="text-lg font-bold text-gray-900">Notification Channels</h2>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-700">Push Notifications</span>
            <input 
              type="checkbox" 
              checked={preferences.push} 
              onChange={() => toggleSwitch('push')}
              className="w-5 h-5 text-green-600 rounded focus:ring-green-500"
            />
          </div>
          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-700">Email Alerts</span>
            <input 
              type="checkbox" 
              checked={preferences.email} 
              onChange={() => toggleSwitch('email')}
              className="w-5 h-5 text-green-600 rounded focus:ring-green-500"
            />
          </div>
          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-700">SMS Alerts</span>
            <input 
              type="checkbox" 
              checked={preferences.sms} 
              onChange={() => toggleSwitch('sms')}
              className="w-5 h-5 text-green-600 rounded focus:ring-green-500"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-8">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h2 className="text-lg font-bold text-gray-900">Notification Types</h2>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-700">Order Updates (New Orders, Cancellations)</span>
            <input 
              type="checkbox" 
              checked={preferences.orderUpdates} 
              onChange={() => toggleSwitch('orderUpdates')}
              className="w-5 h-5 text-green-600 rounded focus:ring-green-500"
            />
          </div>
          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-700">Promotions & Announcements</span>
            <input 
              type="checkbox" 
              checked={preferences.promotions} 
              onChange={() => toggleSwitch('promotions')}
              className="w-5 h-5 text-green-600 rounded focus:ring-green-500"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button 
          onClick={handleSave}
          disabled={isUpdating}
          className="bg-green-700 hover:bg-green-800 text-white font-bold py-3 px-6 rounded-lg transition-colors"
        >
          {isUpdating ? 'Saving...' : 'Save Preferences'}
        </button>
      </div>
    </div>
  );
};
