import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, MessageCircle, User, Minimize2, Maximize2 } from 'lucide-react';
import { useStore } from '../store/useStore';
import * as storage from '../store/storage';

const ChatWindow = ({ 
  student, 
  onClose, 
  isMinimized 
}: { 
  student: any; 
  onClose: () => void;
  isMinimized: boolean;
}) => {
  const { user } = useStore();
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [chatId, setChatId] = useState<string>('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (user && student) {
      const chat = storage.getOrCreateChat(user.id, student.id);
      setChatId(chat.id);
      setMessages(chat.messages);
    }
  }, [user, student]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!newMessage.trim() || !user) return;
    
    const message = storage.sendMessage(chatId, user.id, student.id, newMessage);
    if (message) {
      setMessages([...messages, message]);
      setNewMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (isMinimized) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      className="fixed bottom-6 right-6 w-96 h-[500px] bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col z-50"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <img src={student.avatar} alt={student.name} className="w-10 h-10 rounded-full" />
          <div>
            <h3 className="font-bold text-gray-800">{student.name}</h3>
            <p className="text-xs text-gray-500">Student</p>
          </div>
        </div>
        <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-colors">
          <X size={20} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="text-center text-gray-400 py-8">
            <MessageCircle size={40} className="mx-auto mb-2 opacity-50" />
            <p className="text-sm">Start a conversation with {student.name}</p>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.senderId === user?.id ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] px-4 py-2 rounded-2xl ${
                  msg.senderId === user?.id
                    ? 'bg-blue-600 text-white rounded-br-md'
                    : 'bg-gray-100 text-gray-800 rounded-bl-md'
                }`}
              >
                <p className="text-sm">{msg.content}</p>
                <p className={`text-[10px] mt-1 ${
                  msg.senderId === user?.id ? 'text-blue-200' : 'text-gray-400'
                }`}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message..."
            className="flex-1 px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none text-sm"
          />
          <button
            onClick={handleSend}
            disabled={!newMessage.trim()}
            className="p-3 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export const AdvisorView: React.FC = () => {
  const { user } = useStore();
  const [openChats, setOpenChats] = useState<any[]>([]);
  
  const students = [
    { id: '1', name: 'Alice Smith', email: 'alice@taylors.edu.my', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice', growth: 92, completedGoals: 8, totalGoals: 10, status: 'on_track' },
    { id: '2', name: 'Bob Johnson', email: 'bob@taylors.edu.my', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob', growth: 45, completedGoals: 2, totalGoals: 8, status: 'at_risk' },
    { id: '3', name: 'Charlie Brown', email: 'charlie@taylors.edu.my', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie', growth: 78, completedGoals: 6, totalGoals: 9, status: 'on_track' },
    { id: '4', name: 'Diana Prince', email: 'diana@taylors.edu.my', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Diana', growth: 88, completedGoals: 7, totalGoals: 8, status: 'on_track' },
    { id: '5', name: 'Ethan Hunt', email: 'ethan@taylors.edu.my', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ethan', growth: 32, completedGoals: 1, totalGoals: 7, status: 'at_risk' }
  ];

  const openChat = (student: any) => {
    if (!openChats.find(c => c.id === student.id)) {
      setOpenChats([...openChats, student]);
    }
  };

  const closeChat = (studentId: string) => {
    setOpenChats(openChats.filter(c => c.id !== studentId));
  };

  return (
    <div className="space-y-8 relative">
      {/* Chat Windows */}
      <AnimatePresence>
        {openChats.map((student) => (
          <ChatWindow 
            key={student.id} 
            student={student} 
            onClose={() => closeChat(student.id)}
            isMinimized={false}
          />
        ))}
      </AnimatePresence>

      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Advisor Dashboard</h1>
          <p className="text-gray-500 mt-1">Monitor and guide your students' holistic growth.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-6"
        >
          <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
            <User size={32} />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Total Students</p>
            <h3 className="text-3xl font-bold text-gray-800">{students.length}</h3>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-6"
        >
          <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center text-green-600">
            <MessageCircle size={32} />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Active Chats</p>
            <h3 className="text-3xl font-bold text-gray-800">{openChats.length}</h3>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-6"
        >
          <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-600">
            <span className="text-2xl font-bold">!</span>
          </div>
          <div>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">At Risk</p>
            <h3 className="text-3xl font-bold text-gray-800">{students.filter(s => s.status === 'at_risk').length}</h3>
          </div>
        </motion.div>
      </div>

      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-6">
        <h2 className="text-xl font-bold text-gray-800">Student Progress Overview</h2>
        <div className="space-y-4">
          {students.map((student, i) => (
            <motion.div
              key={student.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-gray-50 p-6 rounded-3xl flex items-center space-x-6 group hover:bg-gray-100 transition-colors"
            >
              <div className="relative">
                <img src={student.avatar} alt={student.name} className="w-16 h-16 rounded-2xl bg-gray-200" />
                <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white ${
                  student.status === 'at_risk' ? 'bg-red-500' : 'bg-green-500'
                }`} />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-gray-800 truncate">{student.name}</h3>
                <p className="text-sm text-gray-500 truncate">{student.email}</p>
              </div>

              <div className="hidden md:flex flex-col items-center px-6 border-x border-gray-200">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Growth</p>
                <p className="text-lg font-bold text-blue-600">{student.growth}%</p>
              </div>

              <div className="hidden lg:flex flex-col items-center px-6">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Goals</p>
                <p className="text-lg font-bold text-gray-800">{student.completedGoals}/{student.totalGoals}</p>
              </div>

              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => openChat(student)}
                  className="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all"
                >
                  <MessageCircle size={20} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
