import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Smile, Meh, Frown, Zap, Heart, Save, Calendar, Search, Filter } from 'lucide-react';
import { useStore } from '../store/useStore';
import type { ReflectionEntry } from '../types';

const MoodButton = ({ mood, icon: Icon, label, active, onClick }: { mood: string; icon: any; label: string; active: boolean; onClick: () => void }) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className={`flex flex-col items-center space-y-2 p-4 rounded-2xl transition-all ${
      active ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-gray-50 text-gray-500 hover:bg-blue-50 hover:text-blue-600'
    }`}
  >
    <Icon size={24} />
    <span className="text-xs font-bold uppercase tracking-wider">{label}</span>
  </motion.button>
);

export const ReflectionJournalPage: React.FC = () => {
  const { reflections, addReflection } = useStore();
  const [content, setContent] = useState('');
  const [selectedMood, setSelectedMood] = useState<ReflectionEntry['mood']>('happy');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    if (!content.trim()) return;
    setIsSaving(true);
    setTimeout(() => {
      const entry: ReflectionEntry = {
        id: Math.random().toString(36).substr(2, 9),
        date: new Date().toISOString().split('T')[0],
        content,
        mood: selectedMood
      };
      addReflection(entry);
      setContent('');
      setIsSaving(false);
    }, 1000);
  };

  const moods = [
    { id: 'happy', icon: Smile, label: 'Happy' },
    { id: 'neutral', icon: Meh, label: 'Neutral' },
    { id: 'sad', icon: Frown, label: 'Sad' },
    { id: 'stressed', icon: Zap, label: 'Stressed' },
    { id: 'excited', icon: Heart, label: 'Excited' }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Reflection Journal</h1>
          <p className="text-gray-500 mt-1">Document your thoughts and track your emotional journey.</p>
        </div>
        <div className="flex space-x-2">
          <button className="p-3 bg-white border border-gray-100 rounded-xl text-gray-500 hover:text-blue-600 transition-colors shadow-sm">
            <Search size={20} />
          </button>
          <button className="p-3 bg-white border border-gray-100 rounded-xl text-gray-500 hover:text-blue-600 transition-colors shadow-sm">
            <Filter size={20} />
          </button>
        </div>
      </header>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-8"
      >
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-gray-800 flex items-center space-x-2">
            <Smile className="text-blue-600" size={20} />
            <span>How are you feeling today?</span>
          </h2>
          <div className="grid grid-cols-5 gap-4">
            {moods.map((m) => (
              <MoodButton
                key={m.id}
                mood={m.id}
                icon={m.icon}
                label={m.label}
                active={selectedMood === m.id}
                onClick={() => setSelectedMood(m.id as any)}
              />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-bold text-gray-800 flex items-center space-x-2">
            <BookOpen className="text-blue-600" size={20} />
            <span>What's on your mind?</span>
          </h2>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-48 p-6 bg-gray-50 border border-gray-100 rounded-3xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all text-gray-700 leading-relaxed"
            placeholder="Start writing your reflection here..."
          />
        </div>

        <div className="flex justify-end">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSave}
            disabled={isSaving || !content.trim()}
            className={`flex items-center space-x-2 px-8 py-4 rounded-2xl font-bold shadow-lg transition-all ${
              isSaving || !content.trim() ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-blue-600 text-white shadow-blue-200 hover:bg-blue-700'
            }`}
          >
            {isSaving ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              />
            ) : (
              <Save size={20} />
            )}
            <span>{isSaving ? 'Saving...' : 'Save Entry'}</span>
          </motion.button>
        </div>
      </motion.div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-800">Past Reflections</h2>
        <div className="space-y-4">
          {reflections.map((entry, i) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-start space-x-6 group hover:shadow-md transition-all"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                entry.mood === 'happy' ? 'bg-green-100 text-green-600' :
                entry.mood === 'sad' ? 'bg-blue-100 text-blue-600' :
                entry.mood === 'stressed' ? 'bg-red-100 text-red-600' :
                entry.mood === 'excited' ? 'bg-purple-100 text-purple-600' : 'bg-gray-100 text-gray-600'
              }`}>
                {(() => {
                  const MoodIcon = moods.find(m => m.id === entry.mood)?.icon;
                  return MoodIcon ? <MoodIcon size={28} /> : null;
                })()}
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-sm text-gray-400 font-medium">
                    <Calendar size={14} />
                    <span>{new Date(entry.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
                    entry.mood === 'happy' ? 'bg-green-50 text-green-600' :
                    entry.mood === 'sad' ? 'bg-blue-50 text-blue-600' :
                    entry.mood === 'stressed' ? 'bg-red-50 text-red-600' :
                    entry.mood === 'excited' ? 'bg-purple-50 text-purple-600' : 'bg-gray-50 text-gray-600'
                  }`}>
                    {entry.mood}
                  </span>
                </div>
                <p className="text-gray-700 leading-relaxed">{entry.content}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
