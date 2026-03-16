import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Target, Calendar, Trash2, Edit2, CheckCircle2, Clock, AlertCircle, X, Flag, ChevronDown } from 'lucide-react';
import { useStore } from '../store/useStore';
import type { AcademicGoal } from '../types';

const CategoryBadge = ({ category }: { category: string }) => {
  const colors: Record<string, string> = {
    academic: 'bg-blue-100 text-blue-700',
    personal: 'bg-purple-100 text-purple-700',
    career: 'bg-emerald-100 text-emerald-700',
    health: 'bg-pink-100 text-pink-700'
  };
  return (
    <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-full ${colors[category] || 'bg-gray-100 text-gray-700'}`}>
      {category}
    </span>
  );
};

const PriorityIndicator = ({ priority }: { priority: string }) => {
  const colors: Record<string, string> = {
    high: 'text-red-500',
    medium: 'text-amber-500',
    low: 'text-green-500'
  };
  const labels: Record<string, string> = {
    high: 'High',
    medium: 'Medium',
    low: 'Low'
  };
  return (
    <span className={`flex items-center space-x-1 text-xs font-bold ${colors[priority]}`}>
      <Flag size={12} fill="currentColor" />
      <span>{labels[priority]}</span>
    </span>
  );
};

const GoalModal = ({ goal, onClose, onSave }: { goal?: AcademicGoal; onClose: () => void; onSave: (goal: Partial<AcademicGoal>) => void }) => {
  const [title, setTitle] = useState(goal?.title || '');
  const [description, setDescription] = useState(goal?.description || '');
  const [deadline, setDeadline] = useState(goal?.deadline || '');
  const [category, setCategory] = useState<AcademicGoal['category']>(goal?.category || 'academic');
  const [priority, setPriority] = useState<AcademicGoal['priority']>(goal?.priority || 'medium');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ title, description, deadline, category, priority });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        className="bg-white w-full max-w-lg rounded-3xl shadow-2xl p-8"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">{goal ? 'Edit Goal' : 'Create New Goal'}</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Goal Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g., Complete Research Paper"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none h-24 resize-none"
              placeholder="Describe your goal..."
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Deadline</label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as AcademicGoal['priority'])}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Category</label>
            <div className="grid grid-cols-4 gap-2">
              {(['academic', 'personal', 'career', 'health'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`py-2 rounded-xl text-xs font-bold capitalize transition-colors ${
                    category === cat
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex space-x-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors"
            >
              {goal ? 'Save Changes' : 'Create'}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export const AcademicGoalPage: React.FC = () => {
  const { goals, addGoal, updateGoal, deleteGoal } = useStore();
  const [isAdding, setIsAdding] = useState(false);
  const [editingGoal, setEditingGoal] = useState<AcademicGoal | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'priority' | 'deadline' | 'progress'>('priority');

  const filteredGoals = goals
    .filter(g => filterCategory === 'all' || g.category === filterCategory)
    .sort((a, b) => {
      if (sortBy === 'priority') {
        const order = { high: 0, medium: 1, low: 2 };
        return order[a.priority] - order[b.priority];
      }
      if (sortBy === 'deadline') {
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      }
      return b.progress - a.progress;
    });

  const handleSaveGoal = (goalData: Partial<AcademicGoal>) => {
    if (editingGoal) {
      updateGoal(editingGoal.id, goalData);
      setEditingGoal(null);
    } else {
      const newGoal: AcademicGoal = {
        id: Math.random().toString(36).substr(2, 9),
        title: goalData.title!,
        description: goalData.description!,
        progress: 0,
        deadline: goalData.deadline!,
        status: 'pending',
        category: goalData.category!,
        priority: goalData.priority!
      };
      addGoal(newGoal);
      setIsAdding(false);
    }
  };

  const handleDeleteGoal = (id: string) => {
    if (confirm('Are you sure you want to delete this goal?')) {
      deleteGoal(id);
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Academic Goals</h1>
          <p className="text-gray-500 mt-1">Track and manage your academic milestones.</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsAdding(true)}
          className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-blue-200 flex items-center space-x-2 hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} />
          <span>New Goal</span>
        </motion.button>
      </header>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-bold text-gray-500">Category:</span>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Categories</option>
            <option value="academic">Academic</option>
            <option value="personal">Personal</option>
            <option value="career">Career</option>
            <option value="health">Health</option>
          </select>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm font-bold text-gray-500">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="priority">Priority</option>
            <option value="deadline">Deadline</option>
            <option value="progress">Progress</option>
          </select>
        </div>
      </div>

      <AnimatePresence>
        {(isAdding || editingGoal) && (
          <GoalModal
            goal={editingGoal || undefined}
            onClose={() => { setIsAdding(false); setEditingGoal(null); }}
            onSave={handleSaveGoal}
          />
        )}
      </AnimatePresence>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">Total Goals</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{goals.length}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">Completed</p>
          <p className="text-3xl font-bold text-green-600 mt-2">{goals.filter(g => g.status === 'completed').length}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">In Progress</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">{goals.filter(g => g.status === 'pending').length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredGoals.map((goal) => (
          <motion.div
            key={goal.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 group hover:shadow-xl hover:shadow-blue-50 transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                  <Target size={24} />
                </div>
                <div className="flex flex-col space-y-1">
                  <CategoryBadge category={goal.category} />
                  <PriorityIndicator priority={goal.priority} />
                </div>
              </div>
              <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => setEditingGoal(goal)}
                  className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                >
                  <Edit2 size={18} />
                </button>
                <button 
                  onClick={() => handleDeleteGoal(goal.id)}
                  className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-800 mb-2">{goal.title}</h3>
            <p className="text-gray-500 text-sm mb-6 line-clamp-2">{goal.description}</p>

            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2 text-gray-500">
                  <Calendar size={16} />
                  <span>Due {new Date(goal.deadline).toLocaleDateString()}</span>
                </div>
                <span className="font-bold text-blue-600">{goal.progress}%</span>
              </div>

              <div className="h-3 bg-gray-100 rounded-full overflow-hidden relative">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${goal.progress}%` }}
                  transition={{ duration: 1 }}
                  className={`h-full rounded-full ${goal.progress === 100 ? 'bg-green-500' : 'bg-blue-600'}`}
                />
              </div>

              <div className="flex items-center justify-between pt-4">
                <div className="flex items-center space-x-2">
                  {goal.progress === 100 ? (
                    <span className="flex items-center space-x-1 text-green-600 text-sm font-bold">
                      <CheckCircle2 size={16} />
                      <span>Completed</span>
                    </span>
                  ) : (
                    <span className="flex items-center space-x-1 text-amber-600 text-sm font-bold">
                      <Clock size={16} />
                      <span>In Progress</span>
                    </span>
                  )}
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={goal.progress}
                  onChange={(e) => updateGoal(goal.id, { progress: parseInt(e.target.value) })}
                  className="w-32 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredGoals.length === 0 && (
        <div className="text-center py-12">
          <Target size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">No goals found. Create your first goal!</p>
        </div>
      )}
    </div>
  );
};
