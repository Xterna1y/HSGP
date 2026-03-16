import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Camera, Bell, Shield, CheckCircle2, X } from 'lucide-react';
import { useStore } from '../store/useStore';

export const ProfilePage: React.FC = () => {
  const { user, updateUser } = useStore();
  const [name, setName] = useState(user?.name || '');
  const [email] = useState(user?.email || '');
  const [notifications, setNotifications] = useState(true);
  const [weeklyReminder, setWeeklyReminder] = useState(true);
  const [privacyLevel, setPrivacyLevel] = useState<'public' | 'advisor_only' | 'private'>('advisor_only');
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar || '');
  const [saved, setSaved] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    updateUser({
      name,
      avatar: avatarPreview || user?.avatar
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-800">Profile Settings</h1>
        <p className="text-gray-500 mt-1">Personalize your experience and manage preferences.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-1"
        >
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center">
            <div className="relative inline-block mb-6">
              <img
                src={avatarPreview || user.avatar}
                alt="Profile"
                className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-blue-100"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-700 transition-colors"
              >
                <Camera size={18} />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
            </div>
            <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
            <p className="text-gray-500 text-sm mt-1">{user.email}</p>
            <span className="inline-block mt-3 px-4 py-1 bg-blue-100 text-blue-600 text-xs font-bold uppercase rounded-full">
              {user.role}
            </span>
          </div>
        </motion.div>

        {/* Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* Personal Info */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center space-x-2">
              <User className="text-blue-600" size={20} />
              <span>Personal Information</span>
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-600 mb-2">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-600 mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="email"
                    value={email}
                    disabled
                    className="w-full pl-10 pr-4 py-3 bg-gray-100 border border-gray-100 rounded-xl text-gray-500 cursor-not-allowed"
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">Email cannot be changed</p>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center space-x-2">
              <Bell className="text-blue-600" size={20} />
              <span>Notifications</span>
            </h3>
            <div className="space-y-4">
              <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors">
                <span className="text-sm font-medium text-gray-700">Enable Notifications</span>
                <button
                  onClick={() => setNotifications(!notifications)}
                  className={`w-12 h-6 rounded-full transition-colors ${
                    notifications ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                    notifications ? 'translate-x-6' : 'translate-x-0.5'
                  }`} />
                </button>
              </label>
              <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors">
                <span className="text-sm font-medium text-gray-700">Weekly Reflection Reminder</span>
                <button
                  onClick={() => setWeeklyReminder(!weeklyReminder)}
                  className={`w-12 h-6 rounded-full transition-colors ${
                    weeklyReminder ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                    weeklyReminder ? 'translate-x-6' : 'translate-x-0.5'
                  }`} />
                </button>
              </label>
            </div>
          </div>

          {/* Privacy */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center space-x-2">
              <Shield className="text-blue-600" size={20} />
              <span>Privacy Settings</span>
            </h3>
            <div className="space-y-3">
              {[
                { value: 'public', label: 'Public', desc: 'Everyone can see your progress' },
                { value: 'advisor_only', label: 'Advisor Only', desc: 'Only your advisor can see your details' },
                { value: 'private', label: 'Private', desc: 'Only you can see your data' }
              ].map((option) => (
                <label
                  key={option.value}
                  className={`flex items-center justify-between p-4 rounded-xl cursor-pointer transition-all ${
                    privacyLevel === option.value 
                      ? 'bg-blue-50 border-2 border-blue-200' 
                      : 'bg-gray-50 border-2 border-transparent hover:border-gray-200'
                  }`}
                >
                  <div>
                    <p className="text-sm font-bold text-gray-800">{option.label}</p>
                    <p className="text-xs text-gray-500">{option.desc}</p>
                  </div>
                  <button
                    onClick={() => setPrivacyLevel(option.value as any)}
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      privacyLevel === option.value 
                        ? 'border-blue-600 bg-blue-600' : 'border-gray-300'
                    }`}
                  >
                    {privacyLevel === option.value && (
                      <CheckCircle2 size={12} className="text-white" />
                    )}
                  </button>
                </label>
              ))}
            </div>
          </div>

          {/* Save Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSave}
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
          >
            {saved ? (
              <>
                <CheckCircle2 size={20} />
                <span>Saved!</span>
              </>
            ) : (
              <span>Save Changes</span>
            )}
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};
