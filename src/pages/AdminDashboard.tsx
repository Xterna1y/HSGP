import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle2, 
  Heart, 
  Target, 
  Trophy, 
  ArrowRight, 
  MessageSquare, 
  ShieldAlert,
  Lightbulb,
  BarChart3,
  Calendar
} from 'lucide-react';

const InsightCard = ({ title, value, description, icon: Icon, color, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col space-y-4"
  >
    <div className="flex items-center justify-between">
      <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center text-white shadow-lg`}>
        <Icon size={24} />
      </div>
      <span className="text-2xl font-bold text-gray-800">{value}</span>
    </div>
    <div>
      <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">{title}</h3>
      <p className="text-xs text-gray-500 mt-1">{description}</p>
    </div>
  </motion.div>
);

const SupportRecommendation = ({ student, reason, action, priority }: any) => (
  <div className="flex items-start space-x-4 p-4 rounded-2xl bg-gray-50 border border-gray-100 group hover:border-blue-200 transition-colors">
    <div className="relative">
      <img src={student.avatar} alt={student.name} className="w-12 h-12 rounded-xl bg-gray-200" />
      {priority === 'high' && (
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white flex items-center justify-center">
          <ShieldAlert size={10} className="text-white" />
        </div>
      )}
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-bold text-gray-800 truncate">{student.name}</h4>
        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
          priority === 'high' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'
        }`}>
          {priority} priority
        </span>
      </div>
      <p className="text-xs text-gray-500 mt-1 line-clamp-1">{reason}</p>
      <div className="flex items-center space-x-2 mt-2">
        <button className="text-[10px] font-bold text-blue-600 hover:underline flex items-center space-x-1">
          <Lightbulb size={12} />
          <span>{action}</span>
        </button>
      </div>
    </div>
  </div>
);

export const AdminDashboard: React.FC = () => {
  const students = [
    { id: '1', name: 'Alice Smith', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice' },
    { id: '2', name: 'Bob Johnson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob' },
    { id: '3', name: 'Charlie Brown', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie' },
    { id: '4', name: 'Diana Prince', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Diana' },
    { id: '5', name: 'Ethan Hunt', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ethan' }
  ];

  const recommendations = [
    { 
      student: students[1], 
      reason: 'Mood score dropped by 40% in the last 3 days.', 
      action: 'Schedule mental health check-in', 
      priority: 'high' 
    },
    { 
      student: students[4], 
      reason: 'Academic goals are 2 weeks behind schedule.', 
      action: 'Offer study planning session', 
      priority: 'high' 
    },
    { 
      student: students[2], 
      reason: 'Has not logged a reflection in 10 days.', 
      action: 'Send encouragement message', 
      priority: 'medium' 
    }
  ];

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Admin Insights</h1>
          <p className="text-gray-500 mt-1">Advanced analytics for student wellbeing and growth support.</p>
        </div>
        <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-2xl shadow-sm border border-gray-100">
          <Calendar size={18} className="text-gray-400" />
          <span className="text-sm font-bold text-gray-600">March 2026</span>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <InsightCard 
          title="Overall Wellbeing" 
          value="7.2/10" 
          description="Average mood across all students" 
          icon={Heart} 
          color="bg-pink-500" 
          delay={0.1} 
        />
        <InsightCard 
          title="Growth Velocity" 
          value="+12%" 
          description="Increase in goal completion rate" 
          icon={TrendingUp} 
          color="bg-blue-500" 
          delay={0.2} 
        />
        <InsightCard 
          title="At Risk" 
          value="14" 
          description="Students requiring immediate attention" 
          icon={AlertCircle} 
          color="bg-red-500" 
          delay={0.3} 
        />
        <InsightCard 
          title="Engagement" 
          value="88%" 
          description="Daily active platform users" 
          icon={Users} 
          color="bg-purple-500" 
          delay={0.4} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Wellbeing Heatmap (Simulated) */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-gray-800 flex items-center space-x-2">
              <BarChart3 className="text-blue-600" size={24} />
              <span>Wellbeing Heatmap</span>
            </h2>
            <div className="flex items-center space-x-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              <span>Low</span>
              <div className="flex space-x-1">
                <div className="w-3 h-3 bg-red-100 rounded-sm" />
                <div className="w-3 h-3 bg-red-300 rounded-sm" />
                <div className="w-3 h-3 bg-red-500 rounded-sm" />
              </div>
              <span>High Risk</span>
            </div>
          </div>
          
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 28 }).map((_, i) => (
              <div key={i} className="space-y-1">
                <div className={`h-12 rounded-xl ${
                  [3, 7, 12, 18, 24].includes(i) ? 'bg-red-500' : 
                  [2, 8, 15, 21].includes(i) ? 'bg-red-300' : 
                  'bg-gray-50'
                } transition-all hover:scale-105 cursor-pointer relative group`}>
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                    Day {i + 1}: {[3, 7, 12, 18, 24].includes(i) ? 'High Risk' : 'Stable'}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-blue-50 rounded-2xl border border-blue-100 flex items-start space-x-3">
            <Lightbulb className="text-blue-600 mt-0.5" size={18} />
            <p className="text-xs text-blue-700 leading-relaxed">
              <strong>Insight:</strong> Wellbeing scores tend to dip on Wednesdays. Consider scheduling mid-week wellness workshops or mindfulness sessions.
            </p>
          </div>
        </motion.div>

        {/* Support Recommendations */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
            <ShieldAlert className="text-red-500" size={24} />
            <span>Support Actions</span>
          </h2>
          <div className="space-y-4 flex-1">
            {recommendations.map((rec, i) => (
              <SupportRecommendation key={i} {...rec} />
            ))}
          </div>
          <button className="mt-8 w-full py-4 bg-gray-50 text-gray-600 rounded-2xl font-bold text-sm hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2">
            <span>View All Recommendations</span>
            <ArrowRight size={16} />
          </button>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Growth Insights */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-8 flex items-center space-x-2">
            <TrendingUp className="text-green-600" size={24} />
            <span>Growth Pillar Analysis</span>
          </h2>
          <div className="space-y-8">
            {[
              { label: 'Academic Excellence', value: 78, icon: Target, color: 'bg-blue-500' },
              { label: 'Leadership Development', value: 64, icon: Trophy, color: 'bg-purple-500' },
              { label: 'Emotional Intelligence', value: 82, icon: Heart, color: 'bg-pink-500' }
            ].map((pillar, i) => (
              <div key={i} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-lg ${pillar.color} flex items-center justify-center text-white`}>
                      <pillar.icon size={16} />
                    </div>
                    <span className="text-sm font-bold text-gray-700">{pillar.label}</span>
                  </div>
                  <span className="text-sm font-bold text-gray-800">{pillar.value}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${pillar.value}%` }}
                    transition={{ duration: 1, delay: i * 0.2 }}
                    className={`h-full rounded-full ${pillar.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-blue-600 to-indigo-700 p-10 rounded-[2.5rem] shadow-2xl text-white relative overflow-hidden"
        >
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-4">Advisor Toolkit</h2>
            <p className="text-blue-100 mb-8 leading-relaxed">
              Access resources and templates to provide better support for your students' holistic growth journey.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <button className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl hover:bg-white/20 transition-all text-left group">
                <MessageSquare className="mb-3 text-blue-200 group-hover:scale-110 transition-transform" size={24} />
                <p className="text-xs font-bold">Communication Templates</p>
              </button>
              <button className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl hover:bg-white/20 transition-all text-left group">
                <CheckCircle2 className="mb-3 text-blue-200 group-hover:scale-110 transition-transform" size={24} />
                <p className="text-xs font-bold">Intervention Checklist</p>
              </button>
            </div>
            <button className="mt-8 w-full bg-white text-blue-600 py-4 rounded-2xl font-bold shadow-lg hover:bg-blue-50 transition-colors">
              Generate Monthly Report
            </button>
          </div>
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"
          />
        </motion.div>
      </div>
    </div>
  );
};
