import React from 'react';
import { motion } from 'framer-motion';
import { Target, Trophy, Heart, BookOpen, ArrowRight, TrendingUp, Calendar, AlertCircle } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Link } from 'react-router-dom';

const StatCard = ({ icon: Icon, label, value, color, delay }: { icon: any; label: string; value: string; color: string; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-4"
  >
    <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center text-white shadow-lg`}>
      <Icon size={24} />
    </div>
    <div>
      <p className="text-sm text-gray-500 font-medium">{label}</p>
      <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
    </div>
  </motion.div>
);

export const Dashboard: React.FC = () => {
  const { user, goals, challenges, wellbeing } = useStore();
  const latestWellbeing = wellbeing[wellbeing.length - 1];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-bold text-gray-800"
          >
            Welcome back, {user?.name.split(' ')[0]}! 👋
          </motion.h1>
          <p className="text-gray-500 mt-1">Here's what's happening with your growth today.</p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium"
        >
          <Calendar size={16} />
          <span>{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
        </motion.div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={Target} label="Academic Goals" value={`${goals.length} Active`} color="bg-blue-600" delay={0.1} />
        <StatCard icon={Trophy} label="Leadership" value={`${challenges.filter(c => c.status === 'completed').length} Badges`} color="bg-purple-600" delay={0.2} />
        <StatCard icon={Heart} label="Wellbeing" value={latestWellbeing.moodScore >= 4 ? 'Excellent' : 'Good'} color="bg-pink-600" delay={0.3} />
        <StatCard icon={TrendingUp} label="Growth Score" value="85%" color="bg-emerald-600" delay={0.4} />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        {/* Academic Goals Widget */}
        <motion.div variants={item} className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800 flex items-center space-x-2">
              <Target className="text-blue-600" size={24} />
              <span>Academic Progress</span>
            </h2>
            <Link to="/goals" className="text-blue-600 text-sm font-semibold hover:underline flex items-center space-x-1">
              <span>View All</span>
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="space-y-6">
            {goals.map((goal) => (
              <div key={goal.id} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-gray-700">{goal.title}</span>
                  <span className="text-gray-500">{goal.progress}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${goal.progress}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-blue-600 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Reflection Reminder */}
        <motion.div variants={item} className="bg-gradient-to-br from-indigo-600 to-blue-700 p-8 rounded-3xl shadow-xl text-white relative overflow-hidden">
          <div className="relative z-10">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
              <BookOpen size={24} />
            </div>
            <h2 className="text-xl font-bold mb-2">Weekly Reflection</h2>
            <p className="text-indigo-100 mb-6 text-sm leading-relaxed">
              Take a moment to reflect on your achievements and challenges this week.
            </p>
            <Link to="/journal">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-white text-indigo-600 py-3 rounded-xl font-bold shadow-lg hover:bg-indigo-50 transition-colors"
              >
                Start Journaling
              </motion.button>
            </Link>
          </div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"
          />
        </motion.div>

        {/* Leadership Challenges */}
        <motion.div variants={item} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
            <Trophy className="text-purple-600" size={24} />
            <span>Leadership Challenges</span>
          </h2>
          <div className="space-y-4">
            {challenges.slice(0, 3).map((challenge) => (
              <div key={challenge.id} className="flex items-center space-x-4 p-4 rounded-2xl bg-gray-50 hover:bg-purple-50 transition-colors cursor-pointer group">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  challenge.status === 'completed' ? 'bg-green-100 text-green-600' : 'bg-purple-100 text-purple-600'
                }`}>
                  {challenge.status === 'completed' ? <AlertCircle size={20} /> : <Trophy size={20} />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-gray-800 group-hover:text-purple-700 transition-colors">{challenge.title}</p>
                  <p className="text-xs text-gray-500 capitalize">{challenge.status.replace('_', ' ')}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Wellbeing Status */}
        <motion.div variants={item} className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
            <Heart className="text-pink-600" size={24} />
            <span>Emotional Wellbeing</span>
          </h2>
          <div className="flex items-end space-x-2 h-40">
            {wellbeing.map((data, i) => (
              <div key={i} className="flex-1 flex flex-col items-center space-y-2">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${data.moodScore * 20}%` }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                  className={`w-full rounded-t-lg ${
                    data.moodScore >= 4 ? 'bg-pink-500' : data.moodScore >= 3 ? 'bg-pink-300' : 'bg-pink-200'
                  }`}
                />
                <span className="text-[10px] text-gray-400 font-medium uppercase">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'][new Date(data.date).getDay()]}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};
