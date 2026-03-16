import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, CheckCircle2, Play, Clock, Award, Shield, Users, Globe } from 'lucide-react';
import { useStore } from '../store/useStore';

const ChallengeCard = ({ challenge, index }: { challenge: any; index: number }) => {
  const { updateChallenge } = useStore();

  const getIcon = (title: string) => {
    if (title.includes('Public')) return <Globe size={24} />;
    if (title.includes('Team')) return <Users size={24} />;
    if (title.includes('Community')) return <Shield size={24} />;
    return <Star size={24} />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col h-full group hover:shadow-xl hover:shadow-purple-50 transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-6">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
          challenge.status === 'completed' ? 'bg-green-100 text-green-600' : 'bg-purple-100 text-purple-600'
        }`}>
          {getIcon(challenge.title)}
        </div>
        <div className="flex items-center space-x-1 bg-amber-50 text-amber-600 px-3 py-1 rounded-full text-xs font-bold">
          <Star size={12} fill="currentColor" />
          <span>{challenge.points} PTS</span>
        </div>
      </div>

      <h3 className="text-xl font-bold text-gray-800 mb-2">{challenge.title}</h3>
      <p className="text-gray-500 text-sm mb-8 flex-1 leading-relaxed">{challenge.description}</p>

      <div className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2 text-gray-400">
            <Clock size={16} />
            <span>Estimated 2 weeks</span>
          </div>
          <span className={`font-bold uppercase tracking-widest text-[10px] px-2 py-1 rounded-md ${
            challenge.status === 'completed' ? 'bg-green-50 text-green-600' :
            challenge.status === 'in_progress' ? 'bg-blue-50 text-blue-600' : 'bg-gray-50 text-gray-500'
          }`}>
            {challenge.status.replace('_', ' ')}
          </span>
        </div>

        {challenge.status === 'available' && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => updateChallenge(challenge.id, 'in_progress')}
            className="w-full bg-purple-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-purple-200 flex items-center justify-center space-x-2 hover:bg-purple-700 transition-colors"
          >
            <Play size={18} fill="currentColor" />
            <span>Start Challenge</span>
          </motion.button>
        )}

        {challenge.status === 'in_progress' && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => updateChallenge(challenge.id, 'completed')}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-blue-200 flex items-center justify-center space-x-2 hover:bg-blue-700 transition-colors"
          >
            <CheckCircle2 size={18} />
            <span>Mark as Complete</span>
          </motion.button>
        )}

        {challenge.status === 'completed' && (
          <div className="w-full bg-green-50 text-green-600 py-3 rounded-xl font-bold flex items-center justify-center space-x-2 border border-green-100">
            <Award size={18} />
            <span>Challenge Completed</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export const LeadershipChallengePage: React.FC = () => {
  const { challenges } = useStore();
  const completedCount = challenges.filter(c => c.status === 'completed').length;
  const totalPoints = challenges.filter(c => c.status === 'completed').reduce((acc, c) => acc + c.points, 0);

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Leadership Challenges</h1>
          <p className="text-gray-500 mt-1">Develop your leadership skills through real-world challenges.</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-3">
            <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
              <Star size={20} fill="currentColor" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Points</p>
              <p className="text-xl font-bold text-gray-800">{totalPoints}</p>
            </div>
          </div>
          <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center">
              <Trophy size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Badges</p>
              <p className="text-xl font-bold text-gray-800">{completedCount}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {challenges.map((challenge, i) => (
          <ChallengeCard key={challenge.id} challenge={challenge} index={i} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-r from-purple-600 to-indigo-700 p-10 rounded-[2.5rem] shadow-2xl text-white relative overflow-hidden"
      >
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-3xl font-bold">Unlock Your Potential</h2>
            <p className="text-purple-100 max-w-md leading-relaxed">
              Complete more challenges to earn exclusive badges and recognition from your academic advisors.
            </p>
            <button className="bg-white text-purple-600 px-8 py-3 rounded-xl font-bold shadow-lg hover:bg-purple-50 transition-colors">
              View Leaderboard
            </button>
          </div>
          <div className="relative">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="w-48 h-48 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md border border-white/30"
            >
              <Trophy size={80} className="text-white drop-shadow-2xl" />
            </motion.div>
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 w-12 h-12 bg-amber-400 rounded-full flex items-center justify-center shadow-lg"
            >
              <Star size={24} fill="white" className="text-white" />
            </motion.div>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full blur-2xl" />
          <div className="absolute bottom-10 right-10 w-32 h-32 bg-white rounded-full blur-3xl" />
        </div>
      </motion.div>
    </div>
  );
};
