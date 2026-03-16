import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Activity, TrendingUp, Calendar, AlertCircle, Smile, Zap, Info, X, MessageSquare, Phone } from 'lucide-react';
import { useStore } from '../store/useStore';

const MoodChart = ({ data }: { data: any[] }) => {
  const maxMood = 5;
  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800 flex items-center space-x-2">
          <Activity className="text-pink-600" size={24} />
          <span>Mood Trends</span>
        </h2>
        <div className="flex items-center space-x-4 text-xs font-bold text-gray-400 uppercase tracking-widest">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-pink-500 rounded-full" />
            <span>Mood</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-indigo-500 rounded-full" />
            <span>Stress</span>
          </div>
        </div>
      </div>

      <div className="relative h-64 flex items-end space-x-4 pt-8">
        {/* Y-Axis Labels */}
        <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-[10px] font-bold text-gray-300 uppercase tracking-widest pr-4 border-r border-gray-50">
          <span>High</span>
          <span>Mid</span>
          <span>Low</span>
        </div>

        {data.map((item, i) => (
          <div key={i} className="flex-1 flex flex-col items-center space-y-2 group relative">
            <div className="w-full flex space-x-1 h-full items-end">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(item.moodScore / maxMood) * 100}%` }}
                transition={{ delay: i * 0.05, duration: 0.8, ease: "easeOut" }}
                className="flex-1 bg-pink-500 rounded-t-lg shadow-lg shadow-pink-100 relative group-hover:bg-pink-600 transition-colors"
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Mood: {item.moodScore}
                </div>
              </motion.div>
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(item.stressLevel / maxMood) * 100}%` }}
                transition={{ delay: i * 0.05 + 0.2, duration: 0.8, ease: "easeOut" }}
                className="flex-1 bg-indigo-500 rounded-t-lg shadow-lg shadow-indigo-100 relative group-hover:bg-indigo-600 transition-colors"
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Stress: {item.stressLevel}
                </div>
              </motion.div>
            </div>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'][new Date(item.date).getDay()]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const InterventionModal = ({ message, onDismiss }: { message: string; onDismiss: () => void }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 50 }}
    className="fixed bottom-6 right-6 z-50 max-w-md"
  >
    <div className="bg-gradient-to-r from-red-500 to-orange-500 p-6 rounded-3xl shadow-2xl text-white relative overflow-hidden">
      <button
        onClick={onDismiss}
        className="absolute top-3 right-3 p-1 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
      >
        <X size={18} />
      </button>
      
      <div className="flex items-start space-x-4">
        <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0">
          <AlertCircle size={24} />
        </div>
        <div className="space-y-3">
          <h3 className="font-bold text-lg">We Care About You 💙</h3>
          <p className="text-white/90 text-sm leading-relaxed">{message}</p>
          <div className="flex space-x-2 pt-2">
            <button className="flex-1 bg-white text-red-500 py-2 rounded-xl text-sm font-bold flex items-center justify-center space-x-1 hover:bg-red-50 transition-colors">
              <MessageSquare size={16} />
              <span>Talk to Advisor</span>
            </button>
            <button className="flex-1 bg-white/20 text-white py-2 rounded-xl text-sm font-bold flex items-center justify-center space-x-1 hover:bg-white/30 transition-colors">
              <Phone size={16} />
              <span>Get Help</span>
            </button>
          </div>
        </div>
      </div>
      
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"
      />
    </div>
  </motion.div>
);

export const WellbeingTrackerPage: React.FC = () => {
  const { wellbeing, showIntervention, interventionMessage, dismissIntervention } = useStore();
  const latest = wellbeing[wellbeing.length - 1];
  const avgMood = wellbeing.length > 0 ? wellbeing.reduce((acc, curr) => acc + curr.moodScore, 0) / wellbeing.length : 0;
  const avgStress = wellbeing.length > 0 ? wellbeing.reduce((acc, curr) => acc + curr.stressLevel, 0) / wellbeing.length : 0;

  return (
    <div className="space-y-8 relative">
      <AnimatePresence>
        {showIntervention && (
          <InterventionModal message={interventionMessage} onDismiss={dismissIntervention} />
        )}
      </AnimatePresence>

      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Wellbeing Tracker</h1>
          <p className="text-gray-500 mt-1">Monitor your emotional health and stress levels.</p>
        </div>
        {avgMood < 2.5 && avgStress > 3 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="bg-red-100 text-red-600 px-4 py-2 rounded-full text-sm font-bold flex items-center space-x-2"
          >
            <AlertCircle size={16} />
            <span>Support Available</span>
          </motion.div>
        )}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <MoodChart data={wellbeing} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-6"
            >
              <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center text-pink-600">
                <TrendingUp size={32} />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Weekly Avg Mood</p>
                <h3 className="text-3xl font-bold text-gray-800">{avgMood.toFixed(1)} / 5.0</h3>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-6"
            >
              <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
                <Zap size={32} />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Weekly Avg Stress</p>
                <h3 className="text-3xl font-bold text-gray-800">{avgStress.toFixed(1)} / 5.0</h3>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6"
          >
            <h2 className="text-xl font-bold text-gray-800 flex items-center space-x-2">
              <AlertCircle className="text-amber-500" size={24} />
              <span>Stress Indicator</span>
            </h2>
            <div className="relative h-4 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(latest?.stressLevel / 5) * 100}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className={`h-full rounded-full ${
                  latest?.stressLevel >= 4 ? 'bg-red-500' : latest?.stressLevel >= 3 ? 'bg-amber-500' : 'bg-green-500'
                }`}
              />
            </div>
            <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-widest">
              <span>Low Stress</span>
              <span>High Stress</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              {latest?.stressLevel >= 4
                ? "Your stress levels are currently high. Consider taking a break or talking to your advisor."
                : "Your stress levels are within a healthy range. Keep up the good work!"}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-pink-500 to-rose-600 p-8 rounded-3xl shadow-xl text-white relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <Heart size={24} />
              </div>
              <h2 className="text-xl font-bold mb-2">Need Support?</h2>
              <p className="text-pink-100 mb-6 text-sm leading-relaxed">
                Our counseling services are always available to help you navigate through tough times.
              </p>
              <button className="w-full bg-white text-pink-600 py-3 rounded-xl font-bold shadow-lg hover:bg-pink-50 transition-colors">
                Book a Session
              </button>
            </div>
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"
            />
          </motion.div>

          <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 flex items-start space-x-4">
            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <Info size={20} />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-bold text-blue-800">Pro Tip</p>
              <p className="text-xs text-blue-600 leading-relaxed">
                Regular journaling can help reduce stress by 20% over time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
